<script setup>
import CosmicUniverse from '../components/CosmicUniverse.vue'
import CosmicVerseBackdrop from '../components/CosmicVerseBackdrop.vue'
import SpaceNavRail from '../components/SpaceNavRail.vue'
import HeroSection from '../components/HeroSection.vue'
import AboutSection from '../components/AboutSection.vue'
import SkillsSection from '../components/SkillsSection.vue'
import ProjectsSection from '../components/ProjectsSection.vue'
import ExperienceSection from '../components/ExperienceSection.vue'
import ContactSection from '../components/ContactSection.vue'
</script>

<template>
  <div class="cosmos-shell">
    <CosmicUniverse />
    <CosmicVerseBackdrop />
    <SpaceNavRail />
    <main class="view-enter cosmos-main">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  </div>
</template>

<style scoped>
.cosmos-shell {
  position: relative;
}

.cosmos-main {
  position: relative;
  z-index: 1;
}
</style>
