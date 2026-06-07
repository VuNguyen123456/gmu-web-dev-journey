<!--
  Vu Nguyen (NetID: vnguy7, Gnumber: G01390056).
  Home page: department heading and navigation to the survey form and the student list.
-->
<template>
<div id="top" class="heading-box" style="margin-top: 20px;">
    <h1>George Mason University - Computer Science Department</h1>
</div>

<div class="nav-buttons">
    <router-link class="nav-btn nav-btn--primary" to="/survey">Student Survey</router-link>
    <router-link class="nav-btn nav-btn--secondary" to="/student-list">Student List</router-link>
</div>
</template>

<script>
export default {
  name: 'HomeView',
}
</script>