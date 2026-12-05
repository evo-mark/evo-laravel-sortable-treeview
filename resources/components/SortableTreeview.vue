<template>
	<div ref="treeview" class="evo-sortable-treeview" :style="{ gridTemplateColumns }">
		<header v-if="modelValue?.length > 0" class="evo-sortable-treeview__header">
			<slot name="header">
				<div
					v-for="(header, index) in headers"
					:key="header.value"
					class="evo-sortable-treeview__header--text"
					:style="{
						gridColumn: index + 2,
						textAlign: header.align ?? 'left'
					}"
				>
					{{ header.title }}
				</div>
			</slot>
		</header>
		<header v-else class="evo-sortable-treeview__header--empty">
			No items found
		</header>
		<ForwardSlots :slots="$slots">
			<SortableTreeviewChildren v-model="modelValue" :depth="0" is-expanded></SortableTreeviewChildren>
		</ForwardSlots>
	</div>
</template>

<script setup>
import SortableTreeviewChildren from "./_SortableTreeviewChildren.vue";
import { ForwardSlots } from "@evomark/vue-forward-slots";
import { usePage } from "@inertiajs/vue3";
import { useId, provide, computed, ref, watch } from "vue";
import { SORTABLE_TREEVIEW } from "./keys";
import { pick } from "es-toolkit";
import axios from "axios";

defineOptions({
	name: "EvoSortableTreeview"
});

const id = useId();

const emit = defineEmits(["sorted", "updated", "error"]);
const props = defineProps({
	model: {
		type: [String, Object],
		required: true
	},
	router: {
		type: Object,
		default: () => ({})
	},
	useInertia: {
		type: Boolean,
		default: false
	},
	reload: {
		type: Array,
		default: null
	}
});

const modelObject = computed(() => (typeof props.model === "string" ? usePage().props[props.model] : props.model));
const config = computed(() => modelObject.value?.config ?? {});
const headers = computed(() => modelObject.value?.headers ?? []);
const modelData = computed(() => modelObject.value?.data ?? modelObject.value);
const modelValue = ref(modelData.value);
watch(modelData, (data) => {
	modelValue.value = data;
});

const gridTemplateColumns = computed(() =>
	["minmax(min-content, 1fr)", ...headers.value.map((h) => h.width ?? "max-content")].join(" ")
);

provide(SORTABLE_TREEVIEW, {
	group: id,
	config,
	treeProps: computed(() => pick(props, ["itemChildren", "itemChildrenCount", "itemTitle", "itemValue", "useInertia", "router", "reload", "model"])),
	emit(key, payload) {
		emit(key, payload);
	},
	onSorted: ($event, parentId) => {
		const ids = $event.map((item) => item[config.value.itemValue]) ?? [];
		emit("sorted", {
			parentId,
			ids,
			$event
		});
		return axios({
			url: config.value.updateSortOrderRoute,
			method: config.value.updateSortOrderMethod,
			data: {
				model: modelObject.value.modelClass,
				parent_id: parentId,
				ids
			},
			withCredentials: true,
			headers: {
				"Content-Type": "application/json",
				Accept: "application/json"
			},
			responseType: "json"
		});
	},
	onLoadChildren: (item) => {
		return axios({
			url: config.value.loadChildrenRoute,
			method: config.value.loadChildrenMethod,
			params: {
				model: modelObject.value.modelClass,
				model_id: item[config.value.itemValue]
			},
			withCredentials: true
		});
	}
});
</script>

<style>
.evo-sortable-treeview {
	display: grid;
	padding-right: 0.5rem;
}
.evo-sortable-treeview__header {
	display: grid;
	grid-column: 1 / -1;
	grid-template-columns: subgrid;
}
.evo-sortable-treeview__header--text {
	white-space: nowrap;
}
.evo-sortable-treeview__header--empty {
	grid-column: 1 / -1;
	display: flex;
	justify-content: center;
}
</style>
