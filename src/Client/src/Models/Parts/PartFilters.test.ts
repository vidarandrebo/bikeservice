import { expect, test } from "vitest";
import { ref } from "vue";
import { Bike } from "../Bikes/Bike.ts";
import { Category } from "../EquipmentTypes/Category.ts";
import { EquipmentType } from "../EquipmentTypes/EquipmentType.ts";
import { Part } from "./Part.ts";
import { usePartFilters } from "./PartFilters.ts";

function part(bikeId: string, typeId: string) {
    return Object.assign(new Part(), { bikeId, typeId });
}

function setup() {
    const bikes = ref(["road", "city"].map((id) => Object.assign(new Bike(), { id })));
    const types = ref([
        Object.assign(new EquipmentType(), { id: "brake", category: Category.Part }),
        Object.assign(new EquipmentType(), { id: "wheel", category: Category.Part }),
        Object.assign(new EquipmentType(), { id: "racing", category: Category.Bike })
    ]);
    const empty = "00000000-0000-0000-0000-000000000000";
    const parts = ref([part("road", "wheel"), part("city", "brake"), part("road", "brake"), part(empty, empty)]);
    return { parts, ...usePartFilters(parts, bikes, types) };
}

test("applies both filters and resets each independently without changing the original order", () => {
    const { parts, filteredParts, bikeFilter, typeFilter } = setup();
    const [wheel, cityBrake, roadBrake, spare] = parts.value;

    expect(filteredParts.value).toEqual([wheel, cityBrake, roadBrake, spare]);
    bikeFilter.value = "road";
    expect(filteredParts.value).toEqual([wheel, roadBrake]);
    typeFilter.value = "brake";
    expect(filteredParts.value).toEqual([roadBrake]);
    bikeFilter.value = "0";
    expect(filteredParts.value).toEqual([cityBrake, roadBrake]);
    typeFilter.value = "0";
    expect(filteredParts.value).toEqual([wheel, cityBrake, roadBrake, spare]);
});

test("offers only part types and matches unassigned rows as displayed in the table", () => {
    const { parts, filteredParts, bikeFilter, typeFilter, typeNames } = setup();
    expect([...typeNames.value.keys()]).toEqual(["brake", "wheel"]);
    const spare = parts.value[3];
    const looseBrake = part("", "brake");
    parts.value.push(looseBrake);

    bikeFilter.value = "unassigned";
    expect(filteredParts.value).toEqual([spare, looseBrake]);
    typeFilter.value = "unassigned";
    expect(filteredParts.value).toEqual([spare]);
});

test("keeps active filters when the parts collection is refreshed", () => {
    const { parts, filteredParts, bikeFilter, typeFilter } = setup();
    bikeFilter.value = "city";
    typeFilter.value = "wheel";
    expect(filteredParts.value).toEqual([]);

    const wheel = part("city", "wheel");
    parts.value = [wheel, part("road", "wheel")];
    expect(filteredParts.value).toEqual([wheel]);
});
