<template>
    <main>
        <section class="section">
            <div class="container">
                <HeadingH1 class="">Parts</HeadingH1>
                <NewPartForm :bikes="bikes" :equipmentTypes="equipmentTypes" @updatePartsEvent="onUpdatePartsEvent">
                </NewPartForm>
                <div class="columns">
                    <BField class="column is-narrow" label="Bike" labelFor="selectBike">
                        <SelectPrimary id="selectBike" v-model="bikeFilter">
                            <option value="0">All Bikes</option>
                            <option value="unassigned">No bike assigned</option>
                            <option v-for="[id, name] in bikeNames" :key="id" :value="id">{{ name }}</option>
                        </SelectPrimary>
                    </BField>
                    <BField class="column is-narrow" label="Part type" labelFor="selectPartType">
                        <SelectPrimary id="selectPartType" v-model="typeFilter">
                            <option value="0">All Types</option>
                            <option value="unassigned">No type assigned</option>
                            <option v-for="[id, name] in typeNames" :key="id" :value="id">{{ name }}</option>
                        </SelectPrimary>
                    </BField>
                </div>
                <BTable :data="filteredParts" hoverable @dblclick="onRowDoubleClick">
                    <BTableColumn v-slot="slotProps" label="Manufacturer">
                        {{ slotProps.row.manufacturer }}
                    </BTableColumn>
                    <BTableColumn v-slot="slotProps" label="Model">
                        {{ slotProps.row.model }}
                    </BTableColumn>
                    <BTableColumn v-slot="slotProps" label="Type">
                        {{ typeNames.get(slotProps.row.typeId) ?? "No type assigned" }}
                    </BTableColumn>
                    <BTableColumn v-slot="slotProps" label="Mileage">
                        {{ slotProps.row.mileage }}
                    </BTableColumn>
                    <BTableColumn v-slot="slotProps" label="Bike">
                        {{ bikeNames.get(slotProps.row.bikeId) ?? "No bike assigned" }}
                    </BTableColumn>
                    <template #empty>No matching parts</template>
                </BTable>
            </div>
        </section>
    </main>
</template>
<script setup lang="ts">
import NewPartForm from "./NewPartForm.vue";
import HeadingH1 from "../Common/Headings/HeadingH1.vue";
import { inject } from "vue";
import {
    DefaultEquipmentTypeCollection,
    EquipmentTypeCollection
} from "../../Models/EquipmentTypes/EquipmentTypeCollection.ts";
import { BikeCollection, DefaultBikeCollection } from "../../Models/Bikes/BikeCollection.ts";
import { DefaultPartCollection, PartCollection } from "../../Models/Parts/PartCollection.ts";
import SelectPrimary from "../Common/SelectPrimary.vue";
import { BField, BTable, BTableColumn } from "buefy";
import { Part } from "../../Models/Parts/Part.ts";
import { usePartFilters } from "../../Models/Parts/PartFilters.ts";
import router from "../../Router";

function onUpdatePartsEvent() {
    fetchParts();
}

function onRowDoubleClick(part: Part) {
    router.push(`/parts/${part.id}`);
}

const { bikes } = inject<BikeCollection>("bikes", DefaultBikeCollection, true);
const { parts, fetchParts } = inject<PartCollection>("parts", DefaultPartCollection, true);
const { equipmentTypes } = inject<EquipmentTypeCollection>("equipmentTypes", DefaultEquipmentTypeCollection, true);

const { bikeFilter, typeFilter, bikeNames, typeNames, filteredParts } = usePartFilters(parts, bikes, equipmentTypes);
</script>
