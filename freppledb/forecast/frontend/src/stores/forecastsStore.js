/*
 * Copyright (C) 2025 by frePPLe bv
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
 * LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
 * OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
 * WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
 */

/**
 * @typedef {Object} ForecastsState
 * @property {Item} item
 * @property {Location} location
 * @property {Customer} customer
 * @property {Array} itemTree
 * @property {Array} locationTree
 * @property {Array} customerTree
 * @property {string} currentSequence
 * @property {string} currentMeasure
 * @property {string} currentBucket
 * @property {Array} preselectedBucketIndexes
 * @property {boolean} loading
 * @property {Object} error
 * @property {number} dataRowHeight
 * @property {Object} bucketChanges
 * @property {Array} history
 * @property {Array} comments
 * @property {string} commentType
 * @property {string} newComment
 * @property {boolean} hasChanges
 * @property {boolean} forecastAttributes
 * @property {boolean} currency
 * @property {Object} editForm
 * @property {Array} tableRows
 * @property {Boolean} showDescription
 * @property {Boolean} isItemFilteredUrLeaf
 */

import { defineStore } from 'pinia';
const REQUIRED_ITEM_PROPERTIES = {
  Name: '',
};

class Item {
  constructor(data = {}) {
    Object.assign(this, REQUIRED_ITEM_PROPERTIES);

    Object.assign(this, data);
  }

  // Get only the required properties
  getRequiredProperties() {
    const { name, description, category, subcategory } = this;
    return { name, description, category, subcategory };
  }

  // Get all custom/optional properties (everything except the required ones)
  getCustomProperties() {
    const result = {};
    const requiredKeys = Object.keys(REQUIRED_ITEM_PROPERTIES);

    for (const [key, value] of Object.entries(this)) {
      if (!requiredKeys.includes(key)) {
        result[key] = value;
      }
    }

    return result;
  }

  // Convert to API format - includes all properties
  toJSON() {
    // Return all properties as-is
    return { ...this };
  }

  // Create an Item instance from API data
  static fromJSON(data) {
    return new Item(data);
  }

  // Clone the item with all its properties
  clone() {
    return new Item({ ...this });
  }

  // Check if all required properties are present and valid
  isValid() {
    return Object.keys(REQUIRED_ITEM_PROPERTIES).every(
      (key) => this[key] !== undefined && this[key] !== null,
    );
  }

  // Update properties while preserving existing ones
  update(attributeData = []) {
    Object.assign(this, Object.fromEntries(attributeData));
    return this;
  }
}

const REQUIRED_LOCATION_PROPERTIES = {
  Name: '',
};

class Location {
  constructor(data = {}) {
    Object.assign(this, REQUIRED_LOCATION_PROPERTIES);

    Object.assign(this, data);
  }

  // Get only the required properties
  getRequiredProperties() {
    const { name, description, category, subcategory } = this;
    return { name, description, category, subcategory };
  }

  // Get all custom/optional properties (everything except the required ones)
  getCustomProperties() {
    const result = {};
    const requiredKeys = Object.keys(REQUIRED_LOCATION_PROPERTIES);

    for (const [key, value] of Object.entries(this)) {
      if (!requiredKeys.includes(key)) {
        result[key] = value;
      }
    }

    return result;
  }

  // Convert to API format - includes all properties
  toJSON() {
    // Return all properties as-is
    return { ...this };
  }

  // Create an Location instance from API data
  static fromJSON(data) {
    return new Location(data);
  }

  // Clone the item with all its properties
  clone() {
    return new Location({ ...this });
  }

  // Check if all required properties are present and valid
  isValid() {
    return Object.keys(REQUIRED_LOCATION_PROPERTIES).every(
      (key) => this[key] !== undefined && this[key] !== null,
    );
  }

  // Update properties while preserving existing ones
  update(attributeData = []) {
    Object.assign(this, Object.fromEntries(attributeData));
    return this;
  }
}

import { isBlank } from '@common/utils.js';
const REQUIRED_CUSTOMER_PROPERTIES = {
  Name: '',
};

class Customer {
  constructor(data = {}) {
    Object.assign(this, REQUIRED_CUSTOMER_PROPERTIES);

    if (!isBlank(data)) {
      Object.assign(this, data);
    }
  }

  // Convert to API format - includes all properties
  toJSON() {
    // Return all properties as-is
    return { ...this };
  }

  // Create an Customer instance from API data
  static fromJSON(data) {
    return new Customer(data);
  }

  // Clone the item with all its properties
  clone() {
    return new Customer({ ...this });
  }

  // Update properties while preserving existing ones
  update(attributeData = []) {
    Object.assign(this, Object.fromEntries(attributeData));
    return this;
  }
}

import { api } from '../services/api.js';
const forecastService = {
  async getItemtree(measure, item = null, location = null, customer = null) {
    let additional = '';
    if (item) additional += '&item=' + window.admin_escape(item);
    if (location) additional += '&location=' + window.admin_escape(location);
    if (customer) additional += '&customer=' + window.admin_escape(customer);
    return api.get('forecast/itemtree/?measure=' + measure + additional);
  },

  async getLocationtree(
    measure,
    item = null,
    location = null,
    customer = null,
  ) {
    let additional = '';
    if (item) additional += '&item=' + window.admin_escape(item);
    if (location) additional += '&location=' + window.admin_escape(location);
    if (customer) additional += '&customer=' + window.admin_escape(customer);
    return api.get('forecast/locationtree/?measure=' + measure + additional);
  },

  async getCustomertree(
    measure,
    item = null,
    location = null,
    customer = null,
  ) {
    let additional = '';
    if (item) additional += '&item=' + window.admin_escape(item);
    if (location) additional += '&location=' + window.admin_escape(location);
    if (customer) additional += '&customer=' + window.admin_escape(customer);
    return api.get('forecast/customertree/?measure=' + measure + additional);
  },

  async getForecastDetails(
    measure,
    item = null,
    location = null,
    customer = null,
  ) {
    let additional = '';
    if (item) additional += '&item=' + window.admin_escape(item);
    if (location) additional += '&location=' + window.admin_escape(location);
    if (customer) additional += '&customer=' + window.admin_escape(customer);
    return api.get('forecast/detail/?measure=' + measure + additional);
  },

  async postForecastDetails(postData) {
    return api.wspost('forecast/detail/', postData);
  },

  async savePreferences(preferencesData) {
    return api.post('settings/', preferencesData);
  },
};

import { toRaw } from 'vue';
import { i18n } from '@spa/common/vueI18n.js';

const ttt = i18n.global.t;

export const useForecastsStore = defineStore('forecasts', {
  state: () => ({
    item: new Item(),
    location: new Location(),
    customer: new Customer(),
    itemTree: {},
    locationTree: {},
    customerTree: {},
    treeBuckets: [], // bucket labels for selection cards
    treeExpansion: {
      item: { 0: new Set() },
      location: { 0: new Set() },
      customer: { 0: new Set() },
    },
    currentSequence: null,
    currentMeasure: null,
    currentBucket: null,
    preselectedBucketIndexes: [],
    loading: false,
    error: {
      title: '',
      showError: false,
      message: '',
      details: '',
      type: 'error',
    },
    dataRowHeight: null,
    showTab: 'forecast',
    bucketChanges: {}, // buckets changed in the UI
    history: [],
    comments: [],
    commentType: '',
    newComment: '',
    hasChanges: false,
    horizon: 'month',
    buckets: [], // buckets arriving from backend
    horizonbuckets: 'month',
    forecastAttributes: {
      oldForecastmethod: 'aggregated',
      forecastmethod: '',
      forecast_out_method: '',
      forecast_out_smape: 0,
    },
    currency: [],
    editForm: {
      selectedMeasure: null,
      startDate: '', // new Date().toISOString().split('T')[0], // Format as YYYY-MM-DD for date input
      endDate: '', // new Date().toISOString().split('T')[0], // Format as YYYY-MM-DD for date input
      mode: 'set', // 'set', 'increase', or 'increasePercent'
      setTo: 0.0,
      increaseBy: 0.0,
      increaseByPercent: 0.0,
    },
    tableRows: [],
    showDescription: false,
    isItemFilteredUrlLeaf: false,
  }),

  getters: {
    measures: () => window.measures,
    bucketsperyear(state) {
      const bucketsPerYear = window.bucketsperyear[0].bucketcount;

      switch (bucketsPerYear) {
        case 12:
          state.horizonbuckets = 'month';
          break;
        case 4:
          state.horizonbuckets = 'quarter';
          break;
        case 1:
          state.horizonbuckets = 'year';
          break;
        case 'default':
          state.horizonbuckets = 'week';
          break;
      }
    },

    preferences(state) {
      const defaultMeasures = [
        'orderstotal3ago',
        'orderstotal2ago',
        'orderstotal1ago',
        'ordersadjustment1ago',
        'orderstotal',
        'ordersadjustment',
        'forecastbaseline',
        'forecastoverride',
        'ordersplanned',
        'forecastplanned',
        'forecasttotal',
      ];
      state.tableRows =
        window.preferences['rows'] === undefined
          ? defaultMeasures
          : window.preferences['rows'];
      state.showDescription =
        window.preferences['showdescription'] === undefined
          ? false
          : window.preferences['showdescription'];

      const rawItemName = window.location.pathname.split('/editor/')[1];
      if (rawItemName !== '') {
        state.currentSequence = 'ILC';
      }

      return window.preferences;
    },
    currentBucketName: () => window.currentbucket,
  },

  actions: {
    createFilteredRoot(itemName) {
      const newRoot = {
        item: itemName,
        description: null,
        values: [],
        lvl: 0,
        children: false,
        visible: true,
        expanded: 0,
      };
      if (toRaw(this.itemTree).length > 0) {
        newRoot.values = [
          {
            bucketname: this.treeBuckets[0],
            value: toRaw(this.itemTree)
              .map((x) => x.values[0].value)
              .reduce((prev, curr) => (curr = prev + curr)),
          },
          {
            bucketname: this.treeBuckets[1],
            value: toRaw(this.itemTree)
              .map((x) => x.values[1].value)
              .reduce((prev, curr) => (curr = prev + curr)),
          },
          {
            bucketname: this.treeBuckets[2],
            value: toRaw(this.itemTree)
              .map((x) => x.values[2].value)
              .reduce((prev, curr) => (curr = prev + curr)),
          },
        ];
        newRoot.children = true;
      } else if (toRaw(this.locationTree).length > 0) {
        newRoot.values = toRaw(this.locationTree)[0].values;
      } else if (toRaw(this.customerTree).length > 0) {
        newRoot.values = toRaw(this.customerTree)[0].values;
      }

      return newRoot;
    },

    // fetch trees and forecast details in parallel
    async loadForecasts(
      itemName = null,
      locationName = null,
      customerName = null,
    ) {
      this.loading = true;
      this.error = null;

      try {
        // Execute all 4 API calls in parallel using Promise.all()
        const [itemResult, locationResult, customerResult, detailsResult] =
          await Promise.all([
            forecastService.getItemtree(
              this.currentMeasure,
              itemName,
              locationName,
              customerName,
            ),
            forecastService.getLocationtree(
              this.currentMeasure,
              itemName,
              locationName,
              customerName,
            ),
            forecastService.getCustomertree(
              this.currentMeasure,
              itemName,
              locationName,
              customerName,
            ),
            forecastService.getForecastDetails(
              this.currentMeasure,
              itemName,
              locationName,
              customerName,
            ),
          ]);

        // Process all results
        this.processItemTree(itemResult);
        this.processLocationTree(locationResult);
        this.processCustomerTree(customerResult);
        this.processForecastDetails(detailsResult);

        return { itemResult, locationResult, customerResult, detailsResult };
      } catch (error) {
        console.error('Batch API Error:', error);
        this.setError({
          title: ttt('Error'),
          message: ttt('Unable to fetch forecast data'),
          details: error.message,
          type: 'error',
        });
        throw error;
      } finally {
        this.loading = false;
      }
    },

    // Extract processing logic for item tree
    processItemTree(result) {
      const { loading, backendError, responseData } = result;
      this.loading = loading;

      if (backendError) {
        this.setError({
          title: ttt('Error'),
          message: ttt('API Error'),
          details: '',
          type: 'error',
        });
        throw new Error(backendError.value.message || ttt('API Error'));
      }

      if (responseData.value) {
        const data = toRaw(responseData.value);

        if (data.length === 0) {
          this.itemTree = data;
          return;
        }

        this.treeBuckets = data[0].values.map((x) => x['bucketname']);

        if (data[0]['lvl'] === 0) {
          this.item.Name = data[0].item;
          if (data[0]['children']) {
            this.treeExpansion.item[0].add(data[0].item);
            data[0]['expanded'] = 1;
          }
        }

        this.itemTree = data;
      }
    },

    // Extract processing logic for location tree
    processLocationTree(result) {
      const { loading, backendError, responseData } = result;
      this.loading = loading;

      if (backendError) {
        this.setError({
          title: ttt('Error'),
          message: ttt('API Error'),
          details: '',
          type: 'error',
        });
        throw new Error(backendError.value.message || ttt('API Error'));
      }

      if (responseData.value) {
        const data = toRaw(responseData.value);

        if (data.length > 0) {
          this.treeBuckets = data[0].values.map((x) => x['bucketname']);
        }

        if (data[0] && data[0]['lvl'] === 0) {
          this.location.Name = data[0].location;
          if (data[0]['children']) {
            this.treeExpansion.location[0].add(data[0].location);
            data[0]['expanded'] = 1;
          }
        }

        this.locationTree = data;
      }
    },

    // Extract processing logic for customer tree
    processCustomerTree(result) {
      const { loading, backendError, responseData } = result;
      this.loading = loading;

      if (backendError) {
        this.setError({
          title: ttt('Error'),
          message: ttt('API Error'),
          details: '',
          type: 'error',
        });
        throw new Error(backendError.value.message || ttt('API Error'));
      }

      if (responseData.value) {
        const data = toRaw(responseData.value);

        if (data.length > 0) {
          this.treeBuckets = data[0].values.map((x) => x['bucketname']);
        }

        if (data[0] && data[0]['lvl'] === 0) {
          this.customer.Name = data[0].customer;
          if (data[0]['children']) {
            this.treeExpansion.customer[0].add(data[0].customer);
            data[0]['expanded'] = 1;
          }
        }

        this.customerTree = data;
      }
    },

    // Extract processing logic for forecast details
    processForecastDetails(result) {
      const { loading, backendError, responseData } = result;
      this.loading = loading;

      const ttt = i18n.global.t;

      if (backendError) {
        this.setError({
          title: ttt('Error'),
          message: ttt('API Error'),
          details: '',
          type: 'error',
        });
        throw new Error(backendError.value.message || ttt('API Error'));
      }

      if (responseData.value) {
        const data = toRaw(responseData.value);

        this.item.update(data['attributes']['item']);
        if (this.itemTree[0] && this.itemTree[0].item === this.item.Name) {
          const desc = data['attributes']['item'].find((x) =>
            [ttt('Description').toLowerCase(), 'description'].includes(
              x[0].toLowerCase(),
            ),
          );
          if (desc) this.itemTree[0].description = desc[1];
        }

        this.location.update(data['attributes']['location']);
        this.customer.update(data['attributes']['customer']);
        this.comments = data['comments'];
        this.buckets = data['forecast'];
        this.forecastAttributes.forecastmethod =
          data['attributes']['forecast']['forecastmethod'];
        this.forecastAttributes.oldForecastmethod =
          data['attributes']['forecast']['forecastmethod'];
        this.forecastAttributes.forecast_out_method =
          data['attributes']['forecast']['forecast_out_method'];
        this.forecastAttributes.forecast_out_smape =
          data['attributes']['forecast']['forecast_out_smape'];
        this.currency.length = 0;
        this.currency.push(...data['attributes']['currency']);
      }
    },

    /*
     * Reload the trees and the details for the current measure and sequence.
     *
     * A failure is already reported in the error dialog by loadForecasts().
     * It is swallowed here so that the callers (a computed getter, a click
     * handler) never end up with an unhandled promise rejection.
     */
    async reloadForecasts() {
      try {
        const rawItemName = window.location.pathname.split('/editor/')[1];
        if (rawItemName !== '') {
          const itemName = decodeURIComponent(
            window.admin_unescape(rawItemName.replace(/\/$/, '')),
          );
          await this.loadForecasts(itemName, null, null);
          this.itemTree.unshift(this.createFilteredRoot(itemName));
          this.itemTree[0].expanded = 1;
        } else {
          await this.loadForecasts();
          this.itemTree[0].expanded = 1;
          this.locationTree[0].expanded = 1;
          this.customerTree[0].expanded = 1;
        }
        return true;
      } catch {
        return false;
      }
    },

    async setCurrentMeasure(measure, save = true) {
      if (this.currentMeasure === measure) return;
      this.currentMeasure = measure;
      if (this.currentSequence === null) return;
      if (!(await this.reloadForecasts())) return;
      if (save) await this.savePreferences();
    },

    async setCurrentSequence(sequence, save = true) {
      if (this.currentSequence === sequence) return;
      this.currentSequence = sequence;
      if (this.currentMeasure === null) return;
      if (!(await this.reloadForecasts())) return;
      if (save) await this.savePreferences();
    },

    setCurrentHeight(height) {
      this.dataRowHeight = height;
      // Update preferences to persist the height
      this.preferences.height = height;
    },

    async setItemLocationCustomer(
      model,
      objectAttributes,
      hasChildren,
      lvl,
      isExpanded = false,
    ) {
      // This function will get the tree values according to the panel ordering
      // and also add get from the backend the leafs/children of the tree.
      let newData = [];
      const objectName = objectAttributes.Name;
      this[model].Name = objectName;
      this[model].Description = objectAttributes.Description;
      const modelSequence = this.currentSequence
        .split('')
        .map((x) => (x === 'I' ? 'item' : x === 'L' ? 'location' : 'customer'));

      let getTree = false;
      const rootParameters = { item: null, location: null, customer: null };
      const childrenParameters = { item: null, location: null, customer: null };
      for (let m of modelSequence) {
        if (getTree) {
          // Batch load remaining trees instead of sequential calls
          const remainingModels = modelSequence.slice(modelSequence.indexOf(m));
          if (remainingModels.length > 0) {
            const batchRequests = remainingModels.map((mod) => {
              switch (mod) {
                case 'item':
                  return forecastService.getItemtree(
                    this.currentMeasure,
                    rootParameters['item'],
                    rootParameters['location'],
                    rootParameters['customer'],
                  );
                case 'location':
                  return forecastService.getLocationtree(
                    this.currentMeasure,
                    rootParameters['item'],
                    rootParameters['location'],
                    rootParameters['customer'],
                  );
                case 'customer':
                  return forecastService.getCustomertree(
                    this.currentMeasure,
                    rootParameters['item'],
                    rootParameters['location'],
                    rootParameters['customer'],
                  );
              }
            });

            const results = await Promise.all(batchRequests);

            // Process results in order
            for (let i = 0; i < remainingModels.length; i++) {
              const mod = remainingModels[i];
              if (mod === 'item') {
                this.processItemTree(results[i]);
              } else if (mod === 'location') {
                this.processLocationTree(results[i]);
              } else if (mod === 'customer') {
                this.processCustomerTree(results[i]);
              }
            }
            getTree = false;
          }
        }
        rootParameters[m] = this[m].Name;
        if (m === model) {
          getTree = true;
          childrenParameters[m] = objectName;
        } else {
          childrenParameters[m] = this[m].Name;
        }
      }

      if (!isExpanded) {
        this.treeExpansion[model][lvl].delete(objectName);
        await this.getForecastDetails(
          childrenParameters['item'],
          childrenParameters['location'],
          childrenParameters['customer'],
        );
        return;
      }

      if (hasChildren) {
        let insertIndex = 0;
        switch (model) {
          case 'item': {
            insertIndex =
              this.itemTree.findIndex((x) => x.item === objectName) + 1;
            newData = await this.getItemtree(
              childrenParameters['item'],
              childrenParameters['location'],
              childrenParameters['customer'],
            );

            this.itemTree.splice(insertIndex, 0, ...newData);

            if (
              !Object.prototype.hasOwnProperty.call(
                this.treeExpansion.item,
                lvl,
              )
            ) {
              this.treeExpansion.item[lvl] = new Set();
            }
            this.treeExpansion.item[lvl].add(objectName);
            break;
          }
          case 'location':
            insertIndex =
              this.locationTree.findIndex((x) => x.location === objectName) + 1;
            newData = await this.getLocationtree(
              childrenParameters['item'],
              childrenParameters['location'],
              childrenParameters['customer'],
            );
            this.locationTree.splice(insertIndex, 0, ...newData);

            if (
              !Object.prototype.hasOwnProperty.call(
                this.treeExpansion.location,
                lvl,
              )
            ) {
              this.treeExpansion.location[lvl] = new Set();
            }
            this.treeExpansion.location[lvl].add(objectName);
            break;
          case 'customer':
            insertIndex =
              this.customerTree.findIndex((x) => x.customer === objectName) + 1;
            newData = await this.getCustomertree(
              childrenParameters['item'],
              childrenParameters['location'],
              childrenParameters['customer'],
            );
            this.customerTree.splice(insertIndex, 0, ...newData);

            if (
              !Object.prototype.hasOwnProperty.call(
                this.treeExpansion.customer,
                lvl,
              )
            ) {
              this.treeExpansion.customer[lvl] = new Set();
            }
            this.treeExpansion.customer[lvl].add(objectName);
            break;
          default:
            break;
        }
      }
      await this.getForecastDetails(
        childrenParameters['item'],
        childrenParameters['location'],
        childrenParameters['customer'],
      );

      await this.savePreferences();
    },

    async getItemtree(
      itemName = null,
      locationName = null,
      customerName = null,
    ) {
      this.loading = true;
      this.error = null;

      try {
        // Use the promise-like behavior of the composable
        const result = await forecastService.getItemtree(
          this.currentMeasure,
          itemName,
          locationName,
          customerName,
        );

        // The result now contains the resolved refs with data
        const { loading, backendError, responseData } = result;
        this.loading = loading;

        if (backendError) {
          this.setError({
            title: ttt('Error'),
            message: ttt('API Error'),
            details: '',
            type: 'error',
          });
          throw new Error(backendError.value.message || ttt('API Error'));
        }

        if (responseData.value) {
          const result = toRaw(responseData.value);

          // special case where url filters a leaf itemtree element
          if (result.length === 0) {
            return result;
          } else {
            this.treeBuckets = result[0].values.map((x) => x['bucketname']);
          }

          if (result[0]['lvl'] === 0) {
            this.item.Name = result[0].item;
            if (result[0]['children']) {
              this.treeExpansion.item[0].add(result[0].item);
              result[0]['expanded'] = 1;
            }
          }

          return result;
        } else {
          console.warn('⚠️ No data received from API');
          return {};
        }
      } catch (error) {
        console.error('API Error:', error);
        this.error = error.message;
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async getLocationtree(
      itemName = null,
      locationName = null,
      customerName = null,
    ) {
      this.error = null;

      try {
        // Use the promise-like behavior of the composable
        const result = await forecastService.getLocationtree(
          this.currentMeasure,
          itemName,
          locationName,
          customerName,
        );

        // The result now contains the resolved refs with data
        const { loading, backendError, responseData } = result;
        this.loading = loading;

        if (backendError) {
          this.setError({
            title: ttt('Error'),
            message: ttt('API Error'),
            details: '',
            type: 'error',
          });
          throw new Error(backendError.value.message || ttt('API Error'));
        }

        if (responseData.value) {
          const result = toRaw(responseData.value);

          if (result.length > 0)
            this.treeBuckets = result[0].values.map((x) => x['bucketname']);

          if (result[0]['lvl'] === 0) {
            this.location.Name = result[0].location;
            if (result[0]['children']) {
              this.treeExpansion.location[0].add(result[0].location);
              result[0]['expanded'] = 1;
            }
          }

          return result;
        } else {
          console.warn('⚠️ No data received from API');
          this.setError({
            title: ttt('warning'),
            error: null,
            message: ttt('⚠️ No data received from API'),
            details: '',
            type: 'error',
          });
          return {};
        }
      } catch (error) {
        console.error('API Error:', error);
        this.error = error.message;
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async getCustomertree(
      itemName = null,
      locationName = null,
      customerName = null,
    ) {
      this.error = null;

      try {
        const result = await forecastService.getCustomertree(
          this.currentMeasure,
          itemName,
          locationName,
          customerName,
        );

        const { loading, backendError, responseData } = result;
        this.loading = loading;

        if (backendError) {
          this.setError({
            title: ttt('Error'),
            message: ttt('API Error'),
            details: '',
            type: 'error',
          });
          throw new Error(backendError.value.message || ttt('API Error'));
        }

        if (responseData.value) {
          const result = toRaw(responseData.value);

          if (result.length > 0)
            this.treeBuckets = result[0].values.map((x) => x['bucketname']);

          if (result[0]['lvl'] === 0) {
            this.customer.Name = result[0].customer;
            if (result[0]['children']) {
              this.treeExpansion.customer[0].add(result[0].customer);
              result[0]['expanded'] = 1;
            }
          }

          return result;
        } else {
          console.warn('⚠️ No data received from API');
          return {};
        }
      } catch (error) {
        console.error('API Error:', error);
        this.error = error.message;
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async getForecastDetails(
      itemName = null,
      locationName = null,
      customerName = null,
    ) {
      this.error = null;

      const ttt = i18n.global.t;

      try {
        const result = await forecastService.getForecastDetails(
          this.currentMeasure,
          itemName,
          locationName,
          customerName,
        );

        const { loading, backendError, responseData } = result;
        this.loading = loading;

        if (backendError) {
          this.setError({
            title: ttt('Error'),
            message: ttt('API Error'),
            details: '',
            type: 'error',
          });
          throw new Error(backendError.value.message || ttt('API Error'));
        }

        if (responseData.value) {
          const result = toRaw(responseData.value);

          this.item.update(result['attributes']['item']);
          // set the description in the item selection card in the top of the screen in case it is null (url as filter)
          if (this.itemTree[0].item === this.item.Name) {
            const desc = result['attributes']['item'].find((x) =>
              [ttt('Description').toLowerCase(), 'description'].includes(
                x[0].toLowerCase(),
              ),
            );
            if (desc) this.itemTree[0].description = desc[1];
          }

          this.location.update(result['attributes']['location']);
          this.customer.update(result['attributes']['customer']);
          this.comments = result['comments'];
          this.buckets = result['forecast'];
          this.forecastAttributes.forecastmethod =
            result['attributes']['forecast']['forecastmethod'];
          this.forecastAttributes.oldForecastmethod =
            result['attributes']['forecast']['forecastmethod'];
          this.forecastAttributes.forecast_out_method =
            result['attributes']['forecast']['forecast_out_method'];
          this.forecastAttributes.forecast_out_smape =
            result['attributes']['forecast']['forecast_out_smape'];
          this.currency.length = 0;
          this.currency.push(...result['attributes']['currency']);

          return result;
        } else {
          console.warn('⚠️ No data received from API');
          return {};
        }
      } catch (error) {
        console.error('API Error:', error);
        this.error = error.message;
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async setForecastMethod(forecastMethod) {
      if (forecastMethod === this.forecastAttributes.oldForecastmethod) return;

      this.hasChanges = true;
      this.forecastAttributes.forecastmethod = forecastMethod;
    },

    setCommentType(newCommentType) {
      this.commentType = newCommentType;
    },

    updateCommentContent(content) {
      this.newComment = content;
      this.hasChanges = true;
    },

    async undo() {
      // Reset comment and forecast attributes
      this.newComment = '';
      this.commentType = '';
      this.forecastAttributes.forecastmethod =
        this.forecastAttributes.oldForecastmethod;

      // Reset edit form to initial state
      this.editForm = {
        selectedMeasure: this.editForm.selectedMeasure,
        startDate: '',
        endDate: '',
        mode: 'set',
        setTo: 0,
        increaseBy: 0,
        increaseByPercent: 0,
      };

      // Reset changes
      this.hasChanges = false;
      this.bucketChanges = {};

      // Refresh forecast details from backend
      await this.getForecastDetails(
        this.item.Name,
        this.location.Name,
        this.customer.Name,
      );
    },

    getBucketIndexesFromFormDates() {
      let bucketIndexes = [];

      for (const bckt in this.buckets) {
        const bucketStartDate = new Date(
          this.buckets[bckt]['startdate'].replace(' ', 'T') + 'Z',
        );
        const bucketEndDate = new Date(
          this.buckets[bckt]['enddate'].replace(' ', 'T') + 'Z',
        );
        const editFormStartDate = new Date(this.editForm.startDate);
        const editFormEndDate = new Date(this.editForm.endDate);

        if (
          bucketStartDate.getTime() < editFormEndDate.getTime() &&
          bucketEndDate.getTime() > editFormStartDate.getTime()
        ) {
          bucketIndexes.push(parseInt(bckt));
        }
        if (bucketStartDate > editFormEndDate) break;
      }
      return bucketIndexes;
    },

    setPreselectedBucketIndexes() {
      this.preselectedBucketIndexes.length = 0;
      this.preselectedBucketIndexes.push(
        ...this.getBucketIndexesFromFormDates(),
      );
    },

    getBucketIndexFromName(bucketName) {
      if (!bucketName) return 0;
      return this.buckets.findIndex((bucket) => bucket.bucket === bucketName);
    },

    getBucket(thisBucket, yearsAgo) {
      if (!this.buckets[thisBucket]) return undefined;

      const bucket = this.buckets[thisBucket];
      const startDate = new Date(bucket.startdate);
      const endDate = new Date(bucket.enddate);

      // Get the date right in the middle between start and end date and subtract years
      const middleDate = new Date(
        Math.round(
          startDate.getTime() + (endDate.getTime() - startDate.getTime()) / 2.0,
        ) -
          365 * 24 * 3600 * 1000 * yearsAgo,
      );

      for (const [index, forecastBucket] of this.buckets.entries()) {
        const bucketStart = new Date(forecastBucket.startdate);
        const bucketEnd = new Date(forecastBucket.enddate);

        if (middleDate >= bucketStart && middleDate < bucketEnd) {
          return index;
        }
      }

      return undefined;
    },

    getBaseMeasureName(measureName) {
      return measureName.replace(/[123]ago$/, '');
    },

    setEditFormValues(field, value) {
      switch (field) {
        case 'selectedMeasure':
          this.editForm.selectedMeasure = value;
          break;
        case 'startDate':
          this.editForm.startDate = value;
          break;
        case 'endDate':
          this.editForm.endDate = value;
          break;
        case 'setTo':
          this.editForm.setTo = value;
          break;
        case 'mode':
          this.editForm.mode = value;
          break;
        case 'increaseBy':
          this.editForm.increaseBy = value;
          break;
        case 'increaseByPercent':
          this.editForm.increaseByPercent = value;
          break;
        default:
          break;
      }
    },

    logChange: function (bckt, measureName, val) {
      this.buckets[bckt][measureName] = val;
      if (bckt in this.bucketChanges) {
        this.bucketChanges[bckt][measureName] = val;
      } else {
        this.bucketChanges[bckt] = {
          bucket: this.buckets[bckt].bucket,
          [measureName]: val,
        };
      }

      // Handle historical measures (1 year ago, 2 years ago, 3 years ago)
      if (measureName.endsWith('1ago')) {
        const years1ago = this.getBucket(bckt, 1);
        if (years1ago >= 0 && this.buckets[years1ago]) {
          const baseMeasure = this.getBaseMeasureName(measureName);
          if (years1ago in this.bucketChanges) {
            this.bucketChanges[years1ago][baseMeasure] = val;
          } else {
            this.bucketChanges[years1ago] = {
              bucket: this.buckets[years1ago].bucket,
              [baseMeasure]: val,
            };
          }
        }
      } else if (measureName.endsWith('2ago')) {
        const years2ago = this.getBucket(bckt, 2);
        if (years2ago >= 0 && this.buckets[years2ago]) {
          const baseMeasure = this.getBaseMeasureName(measureName);
          if (years2ago in this.bucketChanges) {
            this.bucketChanges[years2ago][baseMeasure] = val;
          } else {
            this.bucketChanges[years2ago] = {
              bucket: this.buckets[years2ago].bucket,
              [baseMeasure]: val,
            };
          }
        }
      } else if (measureName.endsWith('3ago')) {
        const years3ago = this.getBucket(bckt, 3);
        if (years3ago >= 0 && this.buckets[years3ago]) {
          const baseMeasure = this.getBaseMeasureName(measureName);
          if (years3ago in this.bucketChanges) {
            this.bucketChanges[years3ago][baseMeasure] = val;
          } else {
            this.bucketChanges[years3ago] = {
              bucket: this.buckets[years3ago].bucket,
              [baseMeasure]: val,
            };
          }
        }
      }
    },

    applyForecastChanges: function () {
      // Make custom changes to forecast
      const msr = this.editForm.selectedMeasure.name;
      const newMSR = msr === 'forecastoverride' ? 'forecasttotal' : msr;
      const isDiscrete = this.editForm.selectedMeasure.discrete;
      for (const bckt of this.getBucketIndexesFromFormDates()) {
        switch (this.editForm.mode) {
          case 'set':
            this.logChange(
              bckt,
              msr,
              isDiscrete
                ? Math.round(this.editForm.setTo)
                : this.editForm.setTo,
            );
            break;
          case 'increase': {
            this.logChange(
              bckt,
              newMSR,
              isDiscrete
                ? Math.round(
                    parseInt(this.buckets[bckt][newMSR]) +
                      this.editForm.increaseBy,
                  )
                : parseFloat(this.buckets[bckt][newMSR]) +
                    this.editForm.increaseBy,
            );
            if (msr === 'forecastoverride') {
              this.logChange(
                bckt,
                'forecastoverride',
                this.buckets[bckt][newMSR],
              );
            }
            break;
          }
          case 'increasePercent': {
            const factor = 1 + this.editForm.increaseByPercent / 100.0;
            this.logChange(
              bckt,
              newMSR,
              isDiscrete
                ? Math.round(this.buckets[bckt][newMSR] * factor)
                : this.buckets[bckt][newMSR] * factor,
            );
            if (msr === 'forecastoverride') {
              this.logChange(
                bckt,
                'forecastoverride',
                this.buckets[bckt][newMSR],
              );
            }
            break;
          }
          default:
            return;
        }

        if (msr === 'forecastoverride') {
          this.buckets[bckt]['forecasttotal'] =
            this.buckets[bckt]['forecastoverride'] !== -1 &&
            this.buckets[bckt]['forecastoverride'] != null &&
            this.buckets[bckt]['forecastoverride'] != ''
              ? this.buckets[bckt]['forecastoverride']
              : this.buckets[bckt]['forecastbaseline'];
        }
        this.hasChanges = true;
      }
    },

    async saveForecastChanges(recalculate = false) {
      this.loading = true;
      this.clearError();
      let payload = Object.values(toRaw(this.bucketChanges));
      payload.forEach((obj) => {
        Object.keys(obj).forEach((key) => {
          if (
            Object.hasOwn(window.measures, key) &&
            (obj[key] === '' || obj[key] == undefined)
          )
            obj[key] = window.measures[key].defaultvalue;
        });
      });
      let newData = {
        item: this.item.Name,
        location: this.location.Name,
        customer: this.customer.Name,
        units: this.currentMeasure,
        horizon: this.horizon,
        buckets: payload,
        horizonbuckets: this.horizonbuckets,
        forecastmethod: this.forecastAttributes.forecastmethod,
        recalculate: recalculate,
      };
      if (this.newComment != '') {
        newData.comment = this.newComment;
        newData.commenttype = this.commentType;
      }

      //remove 1ago, 2ago, 3ago, forecast total and non-editable measures from the data
      for (const bckt in newData.buckets) {
        for (const key of Object.keys(newData.buckets[bckt])) {
          if (key == 'bucket') continue;
          if (
            key.endsWith('1ago') ||
            key.endsWith('2ago') ||
            key.endsWith('3ago')
          ) {
            delete newData.buckets[bckt][key];
          }
          if (
            window.measures[key]['editable'] != undefined &&
            window.measures[key]['editable'] === false
          ) {
            delete newData.buckets[bckt][key];
          }
        }
      }
      newData.buckets = newData.buckets.filter(
        (x) => Object.keys(x).length > 1,
      );

      try {
        const result = await forecastService.postForecastDetails(newData);

        const { loading, backendError, responseData } = result;

        this.loading = loading;

        if (backendError) {
          this.setError({
            title: ttt('API Error'),
            message: ttt('Error in forecast changes'),
            details: '',
            type: 'error',
          });
          throw new Error(
            backendError.value.message || 'API Error in forecast changes',
          );
        }

        if (responseData.value) {
          await this.undo();
        } else {
          console.warn('Forecast changes not saved');
        }
      } catch (error) {
        this.setError({
          title: ttt('Error'),
          message: ttt('Unable to apply forecast changes'),
          details: error.response?.data?.message || error.message,
          type: 'error',
        });
      } finally {
        this.loading = false;
      }
    },

    async savePreferences() {
      this.loading = true;
      this.error = null;
      this.preferences.sequence = this.currentSequence;
      this.preferences.measure = this.currentMeasure;
      this.preferences.showdescription = this.showDescription;
      this.preferences.rows = this.tableRows;
      // Include height in preferences if it exists
      if (this.dataRowHeight !== null) {
        this.preferences.height = this.dataRowHeight;
      }

      try {
        const result = await forecastService.savePreferences({
          'freppledb.forecast.planning': this.preferences,
        });

        const { loading, backendError, responseData } = result;
        this.loading = loading;

        if (backendError) {
          throw new Error(backendError.value.message || ttt('API Error'));
        }

        if (!responseData.value) {
          console.warn('Preferences not saved');
        }
      } catch (error) {
        this.setError({
          title: ttt('Error'),
          message: ttt('Unable to save preferences'),
          details: error.response?.data?.message || error.message,
          type: 'error',
        });
      } finally {
        this.loading = false;
      }
    },

    setShowTab(tab) {
      this.showTab = tab;
    },

    setError(errorData) {
      // Prevent duplicate error dialogs for the same error. The error is
      // reset to null while a request is in flight, so it can be missing.
      if (
        this.error &&
        this.error.showError &&
        this.error.message === (errorData.message || 'An error occurred') &&
        this.error.title === (errorData.title || 'Error')
      ) {
        return;
      }
      this.error = {
        showError: true,
        title: errorData.title || 'Error',
        message: errorData.message || 'An error occurred',
        details: errorData.details || '',
        type: errorData.type || 'error',
      };
    },

    clearError() {
      this.error = {
        showError: false,
        message: '',
        details: '',
        type: 'error',
        title: '',
      };
    },
  },
});
