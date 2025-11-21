<template>
   <SidebarProvider :default-open="true">
      <AppSidebar />
      <SidebarInset>
         <header class="flex h-16 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger />
            <h1 class="text-lg font-semibold">Fit Tools</h1>
         </header>
         <main class="flex-1 p-4">
            <NuxtPage />
         </main>
      </SidebarInset>
   </SidebarProvider>
</template>

<script setup lang="ts">
import AppSidebar from '@/components/AppSidebar.vue'
import {
   SidebarInset,
   SidebarProvider,
   SidebarTrigger
} from "~/components/ui/sidebar"
</script>