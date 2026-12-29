import { computed, ref, type Ref } from "vue";
import type { Bike } from "../Bikes/Bike.ts";
import { Category } from "../EquipmentTypes/Category.ts";
import type { EquipmentType } from "../EquipmentTypes/EquipmentType.ts";
import type { Part } from "./Part.ts";

function matches(filter: string, id: string, names: Map<string, string>) {
    if (filter === "0") return true;
    return filter === "unassigned" ? !names.has(id) : filter === id;
}

export function usePartFilters(parts: Ref<Part[]>, bikes: Ref<Bike[]>, equipmentTypes: Ref<EquipmentType[]>) {
    const bikeFilter = ref("0");
    const typeFilter = ref("0");
    const bikeNames = computed(() => new Map(bikes.value.map((bike) => [bike.id, bike.fullName])));
    const typeNames = computed(() => {
        const partTypes = equipmentTypes.value.filter((type) => type.category === Category.Part);
        return new Map(partTypes.map((type) => [type.id, type.name]));
    });

    const filteredParts = computed(() =>
        parts.value.filter(
            (part) =>
                matches(bikeFilter.value, part.bikeId, bikeNames.value) &&
                matches(typeFilter.value, part.typeId, typeNames.value)
        )
    );

    return { bikeFilter, typeFilter, bikeNames, typeNames, filteredParts };
}
