---
css:
- https://design.canada.ca/css/split-h1.css
- https://design.canada.ca/css/custom.css
- https://use.fontawesome.com/releases/v5.15.4/css/all.css
layout: without-h1
pageclass: cnt-wdth-lmtd
lang: en
title: Filterable search
share: True
breadcrumbs:
- title: Canada.ca design system
  link: https://design.canada.ca/common-design-patterns
description: A generic template for searching and filtering a list of results.
en: Filterable search
dateModified: 2022-12-06
---

<main property="mainContentOfPage" resource="#wb-main" typeof="WebPageElement">

<h1 property="name" id="wb-cont">Filterable search</h1>

<p>Use this template to allow people to search and filter a list of results.</p>

<section class="wb-filter wb-tagfilter wb-paginate"
  data-wb-filter='{
    "selector": "li[data-wb-tags]",
    "section": ".search-results-list",
    "uiTemplate": "#search-controls"
  }'
  data-wb-paginate='{
    "itemsPerPage": 3,
    "selector": "li[data-wb-tags]",
    "section": ".search-results-list",
    "uiTarget": "#search-pagination"
  }'>

  <!-- Search field and result count -->
  <div id="search-controls">

    <div class="form-group">
      <label for="search-input">Search</label>
      <input
        type="search"
        id="search-input"
        class="form-control full-width">
    </div>

    <p class="h4 wb-fltr-info">
      <span data-nbitem></span> results out of
      <span data-total></span>
    </p>

  </div>

  <div class="row">

    <!-- Filters -->
    <div class="col-md-3 search-filters">

      <h2 class="mrgn-tp-md">Filters</h2>

      <!-- Example filter group 1 -->
      <details>
        <summary>Category</summary>

        <fieldset>
          <legend class="wb-inv">Category</legend>

          <ul class="list-unstyled">

            <li class="checkbox">
              <label>
                <input
                  type="checkbox"
                  name="category"
                  class="wb-tagfilter-ctrl"
                  value="category__one">
                Category 1
              </label>
            </li>

            <li class="checkbox">
              <label>
                <input
                  type="checkbox"
                  name="category"
                  class="wb-tagfilter-ctrl"
                  value="category__two">
                Category 2
              </label>
            </li>

          </ul>
        </fieldset>
      </details>

      <!-- Example filter group 2 -->
      <details>
        <summary>Type</summary>

        <fieldset>
          <legend class="wb-inv">Type</legend>

          <ul class="list-unstyled">

            <li class="checkbox">
              <label>
                <input
                  type="checkbox"
                  name="type"
                  class="wb-tagfilter-ctrl"
                  value="type__one">
                Type 1
              </label>
            </li>

            <li class="checkbox">
              <label>
                <input
                  type="checkbox"
                  name="type"
                  class="wb-tagfilter-ctrl"
                  value="type__two">
                Type 2
              </label>
            </li>

          </ul>
        </fieldset>
      </details>

    </div>

    <!-- Search results -->
    <div class="col-md-9">

      <h2 class="mrgn-tp-md">Results</h2>

      <ul class="list-unstyled search-results-list wb-tagfilter-items">

        <!-- Result 1 -->
        <li class="panel panel-default"
            data-wb-tags="category__one type__one">

          <div class="panel-body">

            <h3 class="mrgn-tp-0">
              <a href="#">Result title 1</a>
            </h3>

            <p>
              Short description of the result.
              Provide enough information to help people
              decide whether the result is relevant.
            </p>

          </div>
        </li>

        <!-- Result 2 -->
        <li class="panel panel-default"
            data-wb-tags="category__two type__one">

          <div class="panel-body">

            <h3 class="mrgn-tp-0">
              <a href="#">Result title 2</a>
            </h3>

            <p>
              Short description of the result.
              Provide a clear summary of what people
              can expect to find.
            </p>

          </div>
        </li>

        <!-- Result 3 -->
        <li class="panel panel-default"
            data-wb-tags="category__one type__two">

          <div class="panel-body">

            <h3 class="mrgn-tp-0">
              <a href="#">Result title 3</a>
            </h3>

            <p>
              Short description of the result.
              Include relevant information to help
              people understand the content.
            </p>

          </div>
        </li>

        <!-- Result 4 -->
        <li class="panel panel-default"
            data-wb-tags="category__two type__two">

          <div class="panel-body">

            <h3 class="mrgn-tp-0">
              <a href="#">Result title 4</a>
            </h3>

            <p>
              Short description of the result.
              Keep descriptions concise and informative.
            </p>

          </div>
        </li>

        <!-- Result 5 -->
        <li class="panel panel-default"
            data-wb-tags="category__one type__one">

          <div class="panel-body">

            <h3 class="mrgn-tp-0">
              <a href="#">Result title 5</a>
            </h3>

            <p>
              Short description of the result.
              Explain the purpose or subject of the content.
            </p>

          </div>
        </li>

        <!-- Result 6 -->
        <li class="panel panel-default"
            data-wb-tags="category__two type__two">

          <div class="panel-body">

            <h3 class="mrgn-tp-0">
              <a href="#">Result title 6</a>
            </h3>

            <p>
              Short description of the result.
              Help people identify whether this result
              meets their needs.
            </p>

          </div>
        </li>

      </ul>

      <!-- No results message -->
      <div class="wb-tagfilter-noresult">
        <p>No results match your search or filters.</p>
      </div>

      <!-- Pagination -->
      <div id="search-pagination"></div>

    </div>
  </div>

</section>

</main>
