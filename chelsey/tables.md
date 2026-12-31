---
css:
- https://design.canada.ca/css/split-h1.css
- https://design.canada.ca/css/custom.css
- https://use.fontawesome.com/releases/v5.15.4/css/all.css
layout: default
pageclass: cnt-wdth-lmtd
lang: en
title: Template for filterable table with facets
share: True
breadcrumbs:
- title: Canada.ca design system
  link: https://design.canada.ca/common-design-patterns
description: This is a template for a filterable table.
en: GoC signature 
dateModified: 2022-12-06
--- 
 <main property="mainContentOfPage" resource="#wb-main" typeof="WebPageElement">
 <section class="wb-filter wb-tagfilter wb-paginate"
data-wb-filter='{ "selector": "li[data-wb-tags]", "section": ".list", "uiTemplate": "#funding-search" }'
data-wb-paginate='{ "itemsPerPage": 3, "selector": "li[data-wb-tags]", "section": ".list", "uiTarget": "#pages" }'>
<p>Put a short page description here.</p>
   <h2>Description of the content of the table</h2>

<div id="funding-search">
<div class="form-group">
<label for="funding-search-input">Search</label>
<input type="search" id="funding-search-input" class="form-control full-width">
</div>
<p class="h4 wb-fltr-info"><span data-nbitem></span> results out of <span data-total></span></p>
</div>

<div class="row">
<!-- Filters: keep these before the results -->
<div class="col-md-3 funding-filters">
<h3 class="mrgn-tp-md">Filters</h3>
<details>
<summary>Status</summary>
<fieldset>
<legend class="wb-inv">Status</legend>
<ul class="list-unstyled">
<li class="checkbox"><label><input type="checkbox" name="status" class="wb-tagfilter-ctrl" value="status__open"> Accepting applications</label></li>
<li class="checkbox"><label><input type="checkbox" name="status" class="wb-tagfilter-ctrl" value="status__closed"> Not accepting applications</label></li>
</ul>
</fieldset>
</details>
<details>
<summary>Theme</summary>
<fieldset>
<legend class="wb-inv">Theme</legend>
<ul class="list-unstyled">
<li class="checkbox"><label><input type="checkbox" name="theme" class="wb-tagfilter-ctrl" value="theme__jobs"> Theme 1</label></li>
<li class="checkbox"><label><input type="checkbox" name="theme" class="wb-tagfilter-ctrl" value="theme__community"> Theme 2</label></li>
  <li class="checkbox"><label><input type="checkbox" name="theme" class="wb-tagfilter-ctrl" value="theme__community"> Theme 3</label></li>
  <li class="checkbox"><label><input type="checkbox" name="theme" class="wb-tagfilter-ctrl" value="theme__community"> Theme 4/label></li>
    <li class="checkbox"><label><input type="checkbox" name="theme" class="wb-tagfilter-ctrl" value="theme__community"> Theme 5</label></li>
</ul>
</fieldset>
</details>
</div>

<!-- Results -->
<div class="col-md-9">
<h3 class="mrgn-tp-md">Results</h3>
<ul class="list-unstyled list wb-tagfilter-items">
<li class="panel panel-default" data-wb-tags="status__open theme__jobs">
<div class="panel-body">
<p class="small text-muted text-uppercase mrgn-bttm-sm"><strong>Program name A</strong></p>
<h4 class="mrgn-tp-0"><a href="#">Funding opportunity title 1</a></h4>
<p>Short description of the opportunity.</p>
<p class="bg-info funding-amount"><strong>Up to $50,000</strong></p>
<div class="row">
<p class="col-sm-6 text-success"><span class="fas fa-check-circle mrgn-rght-sm" aria-hidden="true"></span>Accepting applications</p>
<p class="col-sm-6"><span class="fas fa-briefcase mrgn-rght-sm" aria-hidden="true"></span>Jobs, training and education</p>
</div>
</div>
</li>
<li class="panel panel-default" data-wb-tags="status__open theme__community">
<div class="panel-body">
<p class="small text-muted text-uppercase mrgn-bttm-sm"><strong>Program name B</strong></p>
<h4 class="mrgn-tp-0"><a href="#">Funding opportunity title 2</a></h4>
<p>Short description of the opportunity.</p>
<p class="bg-info funding-amount"><strong>Up to $100,000</strong></p>
<div class="row">
<p class="col-sm-6 text-success"><span class="fas fa-check-circle mrgn-rght-sm" aria-hidden="true"></span>Accepting applications</p>
<p class="col-sm-6"><span class="fas fa-users mrgn-rght-sm" aria-hidden="true"></span>Community building</p>
</div>
</div>
</li>
<li class="panel panel-default" data-wb-tags="status__closed theme__jobs">
<div class="panel-body">
<p class="small text-muted text-uppercase mrgn-bttm-sm"><strong>Program name C</strong></p>
<h4 class="mrgn-tp-0"><a href="#">Funding opportunity title 3</a></h4>
<p>Short description of the opportunity.</p>
<p class="bg-info funding-amount"><strong>$5,000 per person</strong></p>
<div class="row">
<p class="col-sm-6 text-danger"><span class="fas fa-times-circle mrgn-rght-sm" aria-hidden="true"></span>Not accepting applications</p>
<p class="col-sm-6"><span class="fas fa-briefcase mrgn-rght-sm" aria-hidden="true"></span>Jobs, training and education</p>
</div>
</div>
</li>
<li class="panel panel-default" data-wb-tags="status__open theme__jobs">
<div class="panel-body">
<p class="small text-muted text-uppercase mrgn-bttm-sm"><strong>Program name D</strong></p>
<h4 class="mrgn-tp-0"><a href="#">Funding opportunity title 4</a></h4>
<p>Short description of the opportunity.</p>
<p class="bg-info funding-amount"><strong>Up to $1,000,000</strong></p>
<div class="row">
<p class="col-sm-6 text-success"><span class="fas fa-check-circle mrgn-rght-sm" aria-hidden="true"></span>Accepting applications</p>
<p class="col-sm-6"><span class="fas fa-briefcase mrgn-rght-sm" aria-hidden="true"></span>Jobs, training and education</p>
</div>
</div>
</li>
<li class="panel panel-default" data-wb-tags="status__closed theme__community">
<div class="panel-body">
<p class="small text-muted text-uppercase mrgn-bttm-sm"><strong>Program name E</strong></p>
<h4 class="mrgn-tp-0"><a href="#">Funding opportunity title 5</a></h4>
<p>Short description of the opportunity.</p>
<p class="bg-info funding-amount"><strong>Up to $25,000</strong></p>
<div class="row">
<p class="col-sm-6 text-danger"><span class="fas fa-times-circle mrgn-rght-sm" aria-hidden="true"></span>Not accepting applications</p>
<p class="col-sm-6"><span class="fas fa-users mrgn-rght-sm" aria-hidden="true"></span>Community building</p>
</div>
</div>
</li>
<li class="panel panel-default" data-wb-tags="status__open theme__community">
<div class="panel-body">
<p class="small text-muted text-uppercase mrgn-bttm-sm"><strong>Program name F</strong></p>
<h4 class="mrgn-tp-0"><a href="#">Funding opportunity title 6</a></h4>
<p>Short description of the opportunity.</p>
<p class="bg-info funding-amount"><strong>Amount based on application</strong></p>
<div class="row">
<p class="col-sm-6 text-success"><span class="fas fa-check-circle mrgn-rght-sm" aria-hidden="true"></span>Accepting applications</p>
<p class="col-sm-6"><span class="fas fa-users mrgn-rght-sm" aria-hidden="true"></span>Community building</p>
</div>
</div>
</li>
</ul>
<div class="wb-tagfilter-noresult"><p>No items match these filters.</p></div>
<div id="pages"></div>
</div>
</div>
</section>
