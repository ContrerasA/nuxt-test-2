<script setup lang="ts">
import {
   Sidebar,
   SidebarContent,
   SidebarGroup,
   SidebarGroupContent,
   SidebarGroupLabel,
   SidebarMenu,
   SidebarMenuButton,
   SidebarMenuItem,
} from "~/components/ui/sidebar"
import {
   Calculator,
   DraftingCompass,
   Drill,
   HardHat,
   LucideFishSymbol,
   PencilLine,
   SquareKanban
} from "lucide-vue-next"

const items = [
   {
      name: "Engineering Tools",
      icon: DraftingCompass,
      items: [
         {title: "Change Request Form", url: "/engineering-tools/change-request-form", icon: PencilLine},
      ]
   },
   {
      name: "Production",
      icon: HardHat,
      items: [
         {title: "Kanban", url: "/kanban", icon: SquareKanban},
         {title: "Fishbone Diagram", url: "/fishbone", icon: LucideFishSymbol}
      ]
   },
   {
      name: "Calculators",
      icon: Calculator,
      items: [
         {title: "Annular Breakout", url: "/calculators/annular-breakout", icon: Drill}
      ]
   }
]
</script>

<template>
   <ClientOnly>
   <Sidebar collapsible="icon">
      <SidebarContent>
         <SidebarGroup v-for="group in items" :key="group.name">
            <SidebarGroupLabel>
               <component :is="group.icon" class="mr-2 h-4 w-4" />
               {{ group.name }}
            </SidebarGroupLabel>
            <SidebarGroupContent>
               <SidebarMenu>
                  <SidebarMenuItem v-for="item in group.items" :key="item.url">
                     <SidebarMenuButton as-child>
                        <a :href="item.url">
                           <component :is="item.icon" />
                           <span>{{ item.title }}</span>
                        </a>
                     </SidebarMenuButton>
                  </SidebarMenuItem>
               </SidebarMenu>
            </SidebarGroupContent>
         </SidebarGroup>
      </SidebarContent>
   </Sidebar>
   </ClientOnly>
</template>
