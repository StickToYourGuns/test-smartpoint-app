<template>
    <div class="flex flex-column ">
        <Menubar :model="items" class="border-noround justify-content-center mb-5">
            <template #item="{ item, props }">
                <router-link v-if="item.route" v-slot="{ href, navigate, isActive }" :to="item.route" custom>
                    <a :href="href" v-bind="props.action" @click="navigate" :class="{ 'text-green-500': isActive }">
                        <i :class="item.icon"></i>
                        <span class="ml-2">{{ item.label }}</span>
                    </a>
                </router-link>
            </template>
        </Menubar>
        <router-view />
    </div>

    <Toast position="bottom-right" />
</template>

<script setup lang="ts">
import Menubar from 'primevue/menubar';
import { useRouter } from 'vue-router'
import Toast from 'primevue/toast';

const router = useRouter()
const items = [
    {
        label: 'Пользователи',
        icon: 'pi pi-home',
        route: '/users'
    },
    {
        label: 'Избранное',
        icon: 'pi pi-star',
        route: '/favorites'
    }
]
</script>