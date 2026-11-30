<!--
  Copyright (C) 2026 by frePPLe bv

  Permission is hereby granted, free of charge, to any person obtaining
  a copy of this software and associated documentation files (the
  "Software"), to deal in the Software without restriction, including
  without limitation the rights to use, copy, modify, merge, publish,
  distribute, sublicense, and/or sell copies of the Software, and to
  permit persons to whom the Software is furnished to do so, subject to
  the following conditions:

  The above copyright notice and this permission notice shall be
  included in all copies or substantial portions of the Software.

  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
  EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
  MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
  NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE
  LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION
  OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION
  WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE
-->

<template>
  <div class="container-fluid pt-3">
    <div class="row">
      <div class="col">
        <h1>
          Explore features
          <div id="toolicons" style="float: right; line-height: 1em">
            <div class="btn-group" role="group">
              <button
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                class="btn btn-sm btn-primary active"
                type="button"
                title="Explore features"
              >
                <span class="fa fa-eye"></span>
              </button>
              <button
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                class="btn btn-sm btn-primary"
                type="button"
                id="dashboardmode"
                value="dashboard"
                title="Dashboard"
                @click="switchToDashboard"
              >
                <span class="fa fa-tachometer"></span>
              </button>
            </div>
          </div>
        </h1>
      </div>
    </div>
    <div class="row mb-3 gy-3">
      <div class="col-md-4 col-sm-12">
        <div class="card h-100">
          <div class="card-header" role="tab">
            <span class="fa fa-wrench float-end"></span>
            <h5 class="card-title">Overall introduction</h5>
          </div>
          <div class="card-body">
            <div class="float-end">
              <iframe
                width="150px"
                src="https://www.youtube.com/embed/GVr27OmDP7w"
                frameborder="0"
                allow="
                  accelerometer;
                  clipboard-write;
                  encrypted-media;
                  gyroscope;
                  picture-in-picture;
                "
                allowfullscreen
              ></iframe>
            </div>
            <p>
              FrePPLe is an advanced planning and scheduling tool for your
              supply chain.
            </p>
            <p>
              FrePPLe manages your planning process from sales forecasting,
              inventory planning, purchasing and production planning. All
              integrated in a single application.
            </p>
            <p>
              Frustrated with your Excel spreadsheets? Explore frePPLe to boost
              your planning process to the next level!
            </p>
          </div>
        </div>
      </div>

      <div class="col-md-4 col-sm-12">
        <div class="card h-100" id="explore-4">
          <div class="card-header" role="tab">
            <span class="fa fa-wrench float-end"></span>
            <h5 class="card-title">Explore production planning</h5>
          </div>
          <div class="card-body">
            <div class="float-end">
              <img
                :src="'/static/img/plan-editor-thumbnail.png'"
                style="width: 100px"
                alt="Plan editor"
              />
            </div>
            <p>Create and manage productions plans</p>
            <ul>
              <li class="disc">
                <p>
                  Finite material and capacity plans created by an
                  <a
                    class="text-decoration-underline"
                    target="_blank"
                    rel="noopener"
                    href="https://frepple.com/docs/current/developer-guide/planning-algorithm.html"
                    >intelligent planning algorithm
                    <i class="fa fa-external-link"></i
                  ></a>
                </p>
              </li>
              <li class="disc">
                <p>
                  Review
                  <a
                    class="text-decoration-underline"
                    :href="prefix + '/resource/'"
                    >resource loading</a
                  >
                </p>
              </li>
              <li class="disc">
                <p>
                  Review
                  <a
                    class="text-decoration-underline"
                    :href="prefix + '/data/input/manufacturingorder/'"
                    >manufacturing orders</a
                  >
                  and track their status
                </p>
              </li>
              <li class="disc">
                <p>
                  Check out the
                  <a
                    class="text-decoration-underline"
                    target="_blank"
                    rel="noopener"
                    href="https://frepple.com/docs/current/videos/production-planning/index.html"
                    >you-tube use case videos <i class="fa fa-youtube-play"></i
                  ></a>
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="col-md-4 col-sm-12">
        <div class="card h-100">
          <div class="card-header" role="tab">
            <span class="fa fa-commenting float-end"></span>
            <h5 class="card-title">Explore collaboration</h5>
          </div>
          <div class="card-body">
            <div class="float-end">
              <a :href="prefix + '/inbox/'">
                <img
                  :src="'/static/img/collaboration-thumbnail.png'"
                  style="width: 100px"
                  alt="Inbox"
                />
              </a>
            </div>
            <p>Share the plan and track progress</p>
            <ul>
              <li class="disc">
                <p>
                  <button
                    class="btn btn-sm btn-primary"
                    style="text-transform: capitalize; cursor: default"
                  >
                    Follow
                  </button>
                  items, resources, sales orders, purchase orders, suppliers,
                  ...
                </p>
              </li>
              <li class="disc">
                <p>
                  Get notification emails or
                  <a
                    class="text-decoration-underline"
                    :href="prefix + '/inbox/'"
                    >messages in your inbox</a
                  >
                  upon activity
                </p>
              </li>
              <li class="disc">
                <p>
                  Evaluate what-if plans by
                  <a
                    class="text-decoration-underline"
                    :href="prefix + '/execute/#scenario_copy'"
                    >copying scenarios</a
                  >
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="row mb-3 gy-3">
      <div class="col-md-4 col-sm-12">
        <div class="card h-100">
          <div class="card-header" role="tab">
            <span class="fa fa-plug float-end"></span>
            <h5 class="card-title">Explore integration</h5>
          </div>
          <div class="card-body">
            <p>Integrate frepple with your IT systems</p>
            <ul>
              <li class="disc">
                <p>
                  <a
                    class="text-decoration-underline"
                    :href="prefix + '/execute/#importfromfolder'"
                    >Import data files</a
                  >
                  in CSV or Excel format
                </p>
              </li>
              <li class="disc">
                <p>
                  <a
                    class="text-decoration-underline"
                    :href="prefix + '/execute/#exporttofolder'"
                    >Export plan results</a
                  >
                  as CSV and Excel files
                </p>
              </li>
              <li class="disc">
                <p>
                  Explore the
                  <a class="text-decoration-underline" :href="prefix + '/api/'"
                    >REST API</a
                  >
                </p>
              </li>
              <li class="disc">
                <p>
                  Learn about the
                  <a
                    rel="noopener"
                    class="text-decoration-underline"
                    target="_blank"
                    href="https://frepple.com/docs/current/erp-integration/odoo-connector/"
                    >odoo connector <i class="fa fa-external-link"></i
                  ></a>
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="col-md-4 col-sm-12">
        <div class="card h-100">
          <div class="card-header" role="tab">
            <span class="fa fa-code float-end"></span>
            <h5 class="card-title">Explore customization</h5>
          </div>
          <div class="card-body">
            <p>Tailor the application to your needs</p>
            <ul>
              <li class="disc">
                <p>
                  Set your own preferences
                  <button
                    class="btn btn-sm btn-primary"
                    style="cursor: default"
                  >
                    <span class="fa fa-wrench"></span>
                  </button>
                  and favorites
                  <button
                    class="btn btn-sm btn-primary"
                    style="cursor: default"
                  >
                    <span class="fa fa-star"></span>
                  </button>
                  for each screen
                </p>
              </li>
              <li class="disc">
                <p>
                  Add
                  <a
                    class="text-decoration-underline"
                    :href="prefix + '/data/reportmanager/sqlreport/'"
                    >custom reports</a
                  >
                  with an SQL query
                </p>
              </li>
              <li class="disc">
                <p>
                  Learn how to
                  <a
                    rel="noopener"
                    class="text-decoration-underline"
                    target="_blank"
                    href="https://frepple.com/docs/current/developer-guide/creating-an-extension-app.php"
                    >create extension apps <i class="fa fa-external-link"></i
                  ></a>
                  in Python
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="col-md-4 col-sm-12">
        <div class="card h-100">
          <div class="card-header" role="tab">
            <span class="fa fa-book float-end"></span>
            <h5 class="card-title">Documentation</h5>
          </div>
          <div class="card-body">
            <p>There is a lot more information out there!</p>
            <ul>
              <li class="disc">
                <p>
                  Complete
                  <a
                    class="text-decoration-underline"
                    href="https://frepple.com/docs/current"
                    rel="noopener"
                    target="_blank"
                    >documentation <i class="fa fa-external-link"></i
                  ></a>
                </p>
              </li>
              <li class="disc">
                <p>
                  Visit the
                  <a
                    class="text-decoration-underline"
                    href="https://github.com/frePPLe/frepple/discussions"
                    rel="noopener"
                    target="_blank"
                    >user discussion forum <i class="fa fa-external-link"></i
                  ></a>
                </p>
              </li>
              <li class="disc">
                <p>
                  Follow us on
                  <a
                    class="text-decoration-underline"
                    href="https://www.linkedin.com/company/frepple/"
                    rel="noopener"
                    target="_blank"
                    >linkedin <i class="fa fa-linkedin-square"></i
                  ></a>
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useSpaStore } from '@spa';

const store = useSpaStore();
const prefix = store.prefix || '';

async function switchToDashboard() {
  try {
    await fetch(prefix + '/api/preferences/', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCookie('csrftoken'),
      },
      body: JSON.stringify({ 'freppledb.wizard': { mode: 'dashboard' } }),
    });
  } catch {
    /* ignore */
  }
  window.location.href = prefix + '/';
}

function getCookie(name) {
  const m = document.cookie.match('(^|;)\\s*' + name + '\\s*=\\s*([^;]+)');
  return m ? decodeURIComponent(m.pop()) : '';
}
</script>
