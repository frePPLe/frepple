/*
 * SPDX-FileCopyrightText: 2025 frePPLe bv
 * SPDX-License-Identifier: licenseRef-frePPLe-Commercial
 */

import { ref } from 'vue';

let webservice = null;
let authenticated = false;
let reconnectTimeout = null;
let reconnectAttempts = 0;
let manualClose = false;
const MAX_RECONNECT_ATTEMPTS = 10;
const INITIAL_RECONNECT_DELAY = 1000;

// Message queue for when WebSocket is not connected
const messageQueue = [];

export const wsresponse = ref([]);
export const connectionState = ref('disconnected');
export const showErrorDialog = ref(false);
export const errorDialogTitle = ref('Websocket connection problem');
export const errorDialogMessage = ref('');
export const errorDialogDetails = ref('');
export const isRestartingWebService = ref(false);

const subscribers = new Map();

function connect() {
  // Allow reconnect only if no active connection or previous failed/closed
  if (
    webservice &&
    (webservice.readyState === WebSocket.OPEN ||
      webservice.readyState === WebSocket.CONNECTING)
  ) {
    if (window.debug)
      console.log('WebSocket: Already connected or connecting, skipping...');
    return;
  }

  if (window.debug) console.log('WebSocket: url is:', window.websocket_url);

  if (!window.websocket_url) {
    console.warn('WebSocket: window.websocket_url not set');
    return;
  }

  manualClose = false;
  if (window.debug)
    console.log('WebSocket: Attempting to connect to', window.websocket_url);
  webservice = new WebSocket(window.websocket_url);
  connectionState.value = 'connecting';

  webservice.onopen = () => {
    if (window.debug) console.log('WebSocket: Connected successfully');
    connectionState.value = 'connected';
    reconnectAttempts = 0;

    // Send authentication if needed (always re-auth on reconnect like Angular does)
    if (window.service_token) {
      if (window.debug) console.log('WebSocket: Sending authentication');
      webservice.send('/authenticate/' + window.service_token);
      authenticated = true;
    }

    notifySubscribers('connected', { state: 'connected' });

    // Flush queued messages after a delay to ensure authentication is processed by server
    setTimeout(() => {
      if (window.debug)
        console.log('WebSocket: Flushing message queue after auth delay');
      flushMessageQueue();
    }, 100);
  };

  webservice.onmessage = (event) => {
    const msgPreview =
      event.data.length > 300
        ? event.data.substring(0, 300) + '...'
        : event.data;
    try {
      const jsondoc = JSON.parse(event.data);
      if (window.debug)
        console.log(
          'WebSocket: Parsed JSON keys:',
          Object.keys(jsondoc),
          'category:',
          jsondoc.category,
        );
      if (window.debug) console.log(jsondoc);

      if (jsondoc.category === 'error') {
        if (window.debug) console.log('WebSocket error:', jsondoc);
        wsresponse.value = ['error', jsondoc];
        notifySubscribers('error', jsondoc);
        if (!showErrorDialog.value) {
          showWebSocketError(
            'Webservice error',
            jsondoc.description || 'An error occurred',
            jsondoc.category ? JSON.stringify(jsondoc, null, 2) : '',
          );
        }
      } else {
        wsresponse.value = ['websocket-' + jsondoc.category, jsondoc];
        notifySubscribers(jsondoc.category, jsondoc);
      }
    } catch (e) {
      console.error('Failed to parse WebSocket message:', e);
    }
  };

  webservice.onerror = (error) => {
    console.error('WebSocket error:', error);
    connectionState.value = 'error';
    notifySubscribers('error', { error });
    if (!showErrorDialog.value) {
      showWebSocketError(
        'Websocket connection problem',
        "The web service isn't running. Use the web service task in the admin/execute screen to restart it.",
      );
    }
  };

  webservice.onclose = () => {
    connectionState.value = 'disconnected';
    notifySubscribers('disconnected', { state: 'disconnected' });
    if (manualClose) return;
    scheduleReconnect();
  };
}

function scheduleReconnect() {
  if (reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
    console.error('Max reconnect attempts reached');
    connectionState.value = 'failed';
    notifySubscribers('failed', { state: 'failed' });
    // Attempt to restart the web service (like AngularJS does)
    showWebSocketError(
      'Websocket connection problem',
      "The web service isn't running. Use the web service task in the admin/execute screen to restart it.",
      `Failed after ${MAX_RECONNECT_ATTEMPTS} reconnect attempts.`,
    );
    restartWebService(() => {
      // After restart, reset and reconnect
      reconnectAttempts = 0;
      connect();
    });
    return;
  }

  const delay = INITIAL_RECONNECT_DELAY * Math.pow(2, reconnectAttempts);
  reconnectAttempts++;
  connectionState.value = 'reconnecting';
  notifySubscribers('reconnecting', {
    state: 'reconnecting',
    attempt: reconnectAttempts,
  });

  reconnectTimeout = setTimeout(() => {
    connect();
  }, delay);
}

function disconnect() {
  manualClose = true;
  if (reconnectTimeout) {
    clearTimeout(reconnectTimeout);
    reconnectTimeout = null;
  }
  if (webservice) {
    const ws = webservice;
    webservice = null;
    ws.onopen = null;
    ws.onmessage = null;
    ws.onerror = null;
    ws.onclose = null;
    ws.close();
  }
  authenticated = false;
  reconnectAttempts = 0;
  messageQueue.length = 0;
  connectionState.value = 'disconnected';
}

let keepAliveInterval = null;

function startKeepAlive() {
  if (keepAliveInterval) return;
  keepAliveInterval = setInterval(() => {
    if (webservice && webservice.readyState === WebSocket.OPEN) {
      webservice.send('/alive/');
    }
  }, 600000);
}

function stopKeepAlive() {
  if (keepAliveInterval) {
    clearInterval(keepAliveInterval);
    keepAliveInterval = null;
  }
}

function flushMessageQueue() {
  if (window.debug)
    console.log(
      'WebSocket: Flushing message queue, count:',
      messageQueue.length,
    );
  while (messageQueue.length > 0) {
    const data = messageQueue.shift();
    if (webservice && webservice.readyState === WebSocket.OPEN) {
      if (window.debug) console.log('WebSocket: Sending queued message:', data);
      webservice.send(data);
    }
  }
}

export function send(data) {
  // If not connected, queue the message and try to connect
  if (!webservice || webservice.readyState !== WebSocket.OPEN) {
    if (!messageQueue.includes(data)) {
      messageQueue.push(data);
      if (window.debug) console.log('WebSocket: Queued message:', data);
    }
    // Always try to connect if not connected
    connect();
    return;
  }

  // WebSocket is open - send authentication if not done, then send the message
  if (!authenticated && window.service_token) {
    if (window.debug) console.log('WebSocket: Sending authentication');
    webservice.send('/authenticate/' + window.service_token);
    authenticated = true;
  }

  if (window.debug) if (window.debug) console.log('send:' + data);
  webservice.send(data);
}

export function subscribe(category, callback) {
  if (!subscribers.has(category)) {
    subscribers.set(category, new Set());
  }
  subscribers.get(category).add(callback);

  return () => {
    const categorySubs = subscribers.get(category);
    if (categorySubs) {
      categorySubs.delete(callback);
    }
  };
}

function notifySubscribers(category, data) {
  const categorySubs = subscribers.get(category);
  if (categorySubs) {
    categorySubs.forEach((callback) => callback(data));
  }

  const wildcardSubs = subscribers.get('*');
  if (wildcardSubs) {
    wildcardSubs.forEach((callback) => callback(category, data));
  }
}

export function showWebSocketError(title, message, details = '') {
  errorDialogTitle.value = title;
  errorDialogMessage.value = message;
  errorDialogDetails.value = details;
  showErrorDialog.value = true;
  notifySubscribers('weberror', { title, message, details });
}

export function hideWebSocketError() {
  showErrorDialog.value = false;
  errorDialogMessage.value = '';
  errorDialogDetails.value = '';
}

export function restartWebServiceAndReload() {
  isRestartingWebService.value = true;
  errorDialogMessage.value = 'Starting Web Service, please wait a moment...';
  restartWebService(() => {
    isRestartingWebService.value = false;
    window.location.reload();
  });
}

function restartWebService(callback) {
  if (window.debug) console.log('restarting webservice');
  fetch(window.url_prefix + '/execute/api/runwebservice/', {
    method: 'POST',
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.message === 'Successfully launched task') {
        const taskid = data.taskid;
        const idUrl = window.url_prefix + '/execute/api/status/?id=' + taskid;

        const checkStatus = setInterval(() => {
          fetch(idUrl, { method: 'GET' })
            .then((resp) => resp.json())
            .then((statusData) => {
              const result = statusData[Object.keys(statusData)[0]];
              if (result.message === 'Web service active') {
                clearInterval(checkStatus);
                if (callback) callback();
                else connect();
              } else if (
                result.finished &&
                result.status === 'Done' &&
                result.message === 'Web service active'
              ) {
                clearInterval(checkStatus);
                if (callback) callback();
                else connect();
              } else if (
                result.status === 'Done' &&
                result.message &&
                result.message !== 'Web service active'
              ) {
                clearInterval(checkStatus);
                console.error('Failed to start web service:', result);
              }
            })
            .catch((err) => {
              console.error('Error checking status:', err);
              clearInterval(checkStatus);
            });
        }, 1000);
      } else {
        console.error('Failed to launch web service task:', data);
      }
    })
    .catch((err) => {
      console.error('Error launching web service:', err);
    });
}

export { connect, disconnect };
