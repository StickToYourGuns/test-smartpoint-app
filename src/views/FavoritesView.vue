<template>
    <!-- text-center text-2xl text-gray-500 -->
    <div v-if="favorites.length === 0" class="flex flex-column align-items-center gap-2">
        <i class="pi pi-star" style="font-size: 2rem"></i>
        <span class="text-center">Список избранных пуст</span>
    </div>
    <div class="grid px-2 md:px-4 lg:px-6 xl:px-8 max-w-full">
        <div v-for="user in favorites" :key="user.id" class="col-12 md:col-6 lg:col-4 xl:col-3">
            <Card>
                <template #title>{{ user.name }}</template>
                <template #content>
                    <p><b>Email:</b> {{ user.email }}</p>
                    <p><b>Phone:</b> {{ user.phone }}</p>
                    <p><b>Address:</b> {{ user.address.street }}, {{ user.address.city }}</p>
                    <p><b>Company:</b> {{ user.company.name }}</p>
                    <p><b>Website:</b> <a :href="'https://' + user.website" target="_blank">{{ user.website }}</a>
                    </p>
                </template>
                <template #footer>
                    <Button label="Удалить из избранного" icon="pi pi-trash" severity="danger" outlined
                        @click="store.removeFromFavorites(user.id)" />
                </template>
            </Card>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useFavoritesStore } from '@/stores/favorites'
import Card from 'primevue/card';
import Button from 'primevue/button';

const store = useFavoritesStore()
const favorites = computed(() => store.favorites)
</script>