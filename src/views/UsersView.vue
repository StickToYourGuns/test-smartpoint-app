<template>
    <DataTable :value="users" paginator stripedRows :rows="5" :rowsPerPageOptions="[5, 10, 20]"
        tableStyle="min-width: 70rem" sortMode="multiple" removableSort :loading="loading">
        <Column field="id" header="ID" sortable />
        <Column field="name" header="Name" sortable style="width: 15%" />
        <Column field="email" header="Email" sortable style="width: 15%" />
        <Column field="address.street" header="Street" sortable style="width: 15%" />
        <Column field="phone" header="Phone" sortable style="width: 15%" />
        <Column field="company.name" header="Company" sortable style="width: 15%" />
        <Column header="Избранное" style="width: 15%">
            <template #body="{ data }">
                <Button :icon="isFavorite(data.id) ? 'pi pi-star-fill' : 'pi pi-star'"
                    :severity="isFavorite(data.id) ? 'success' : 'contrast'"
                    :label="isFavorite(data.id) ? 'В избранном' : 'В избранное'" rounded
                    @click="toggleFavorite(data)" />
            </template>
        </Column>
    </DataTable>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useFavoritesStore } from '@/stores/favorites'
import type { User } from '@/types/user'
import { useToast } from 'primevue/usetoast';
import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import Button from 'primevue/button';


const users = computed<User[]>(() => store.users)
const loading = computed<boolean>(() => store.isLoading)
const store = useFavoritesStore()
const toast = useToast();

const isFavorite = (id: number) => store.isFavorite(id)
const toggleFavorite = (user: User) => store.toggleFavorites(user)

onMounted(async () => {
    const result = await store.getUsers()

    if ('error' in result) {
        console.log('Компонент: ошибка', result.error)
        toast.add({
            severity: 'error',
            summary: 'Ошибка загрузки пользователей',
            detail: result.error as string,
            life: 7000,
        })
    }
})
</script>