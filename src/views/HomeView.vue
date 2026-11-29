<script setup lang="ts">
import HeroSection from '../components/HeroSection.vue'
import StatsBar from '../components/StatsBar.vue'
import HowItWorks from '../components/HowItWorks.vue'
import FeaturesSection from '../components/FeaturesSection.vue'
import ForPharmacies from '../components/ForPharmacies.vue'
import PlatformEcosystem from '../components/PlatformEcosystem.vue'
import TrustSecurity from '../components/TrustSecurity.vue'
import HomeDownloadCta from '../components/HomeDownloadCta.vue'

</script>

<template>
  <div class="home">
    <HeroSection />
    <StatsBar />
    <HowItWorks />
    <FeaturesSection />
    <ForPharmacies />
    <PlatformEcosystem />
    <TrustSecurity />
    <HomeDownloadCta />
  </div>
</template>

<style scoped>
.home {
  padding-top: 60px;
}
</style>
