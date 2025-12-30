import { Link, router, useForm, createInertiaApp } from "@inertiajs/vue3";
import { resolveComponent, withCtx, createVNode, createTextVNode, useSSRContext, toDisplayString, createBlock, openBlock, createCommentVNode, mergeProps, createApp, h } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderSlot, ssrRenderClass, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList } from "vue/server-renderer";
/* empty css     */
import axios from "axios";
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const _sfc_main$9 = {
  name: "AppLayout",
  components: {
    Link
  },
  computed: {
    currentRoute() {
      return this.$page?.url || window.location.pathname;
    },
    authUser() {
      return this.$page?.props?.auth?.user;
    },
    flashSuccess() {
      return this.$page?.props?.flash?.success;
    },
    flashError() {
      return this.$page?.props?.flash?.error;
    }
  },
  methods: {
    logout() {
      router.post(route("logout"));
    },
    clearFlash() {
      this.$inertia.visit(this.currentRoute, {
        preserveState: true,
        preserveScroll: true
      });
    }
  }
};
function _sfc_ssrRender$9(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_Link = resolveComponent("Link");
  _push(`<div${ssrRenderAttrs(_attrs)}><nav class="bg-white shadow-lg"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex justify-between h-16"><div class="flex items-center">`);
  _push(ssrRenderComponent(_component_Link, {
    href: _ctx.route("home"),
    class: "flex items-center"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<span class="text-2xl font-bold text-primary-600"${_scopeId}>Блог</span>`);
      } else {
        return [
          createVNode("span", { class: "text-2xl font-bold text-primary-600" }, "Блог")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`<div class="hidden sm:ml-6 sm:flex sm:space-x-8">`);
  _push(ssrRenderComponent(_component_Link, {
    href: _ctx.route("articles.index"),
    class: ["inline-flex items-center px-1 pt-1 text-sm font-medium border-b-2 border-transparent transition-colors duration-200", $options.currentRoute === "/" || $options.currentRoute.startsWith("/articles") ? "border-primary-500 text-gray-900" : "text-gray-500 hover:text-gray-700 hover:border-gray-300"]
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(` Статьи `);
      } else {
        return [
          createTextVNode(" Статьи ")
        ];
      }
    }),
    _: 1
  }, _parent));
  if ($options.authUser) {
    _push(ssrRenderComponent(_component_Link, {
      href: _ctx.route("articles.create"),
      class: ["inline-flex items-center px-1 pt-1 text-sm font-medium border-b-2 border-transparent transition-colors duration-200", $options.currentRoute === "/articles/create" ? "border-primary-500 text-gray-900" : "text-gray-500 hover:text-gray-700 hover:border-gray-300"]
    }, {
      default: withCtx((_, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(` Новая статья `);
        } else {
          return [
            createTextVNode(" Новая статья ")
          ];
        }
      }),
      _: 1
    }, _parent));
  } else {
    _push(`<!---->`);
  }
  _push(`</div></div><div class="flex items-center space-x-4">`);
  if ($options.authUser) {
    _push(`<div class="flex items-center space-x-3"><div class="flex items-center space-x-2"><div class="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center"><span class="text-primary-600 font-medium text-sm">${ssrInterpolate($options.authUser.name.charAt(0).toUpperCase())}</span></div><span class="text-sm text-gray-700 hidden md:inline">${ssrInterpolate($options.authUser.name)}</span></div><form><button type="submit" class="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-colors duration-200"> Выйти </button></form></div>`);
  } else {
    _push(`<div class="flex items-center space-x-3"><a${ssrRenderAttr("href", _ctx.route("login"))} class="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-colors duration-200"> Войти </a><a${ssrRenderAttr("href", _ctx.route("register"))} class="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200"> Регистрация </a></div>`);
  }
  _push(`</div></div></div></nav>`);
  if ($options.flashSuccess) {
    _push(`<div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3"><div class="max-w-7xl mx-auto flex justify-between items-center"><span>${ssrInterpolate($options.flashSuccess)}</span><button class="text-green-700 hover:text-green-900"> × </button></div></div>`);
  } else {
    _push(`<!---->`);
  }
  if ($options.flashError) {
    _push(`<div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3"><div class="max-w-7xl mx-auto flex justify-between items-center"><span>${ssrInterpolate($options.flashError)}</span><button class="text-red-700 hover:text-red-900"> × </button></div></div>`);
  } else {
    _push(`<!---->`);
  }
  _push(`<main class="min-h-screen bg-gray-50 py-6"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">`);
  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</div></main></div>`);
}
const _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Layouts/AppLayout.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
const AppLayout = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["ssrRender", _sfc_ssrRender$9]]);
const _sfc_main$8 = {
  components: {
    Link
  },
  props: {
    article: Object,
    categories: [Array, Object]
  },
  data() {
    return {
      imagePreview: null,
      imageFile: null,
      form: useForm({
        title: this.article?.title || "",
        content: this.article?.content || "",
        category_id: this.article?.category_id ? String(this.article.category_id) : "",
        image: null,
        delete_image: false,
        is_published: this.article?.is_published ?? true
      })
    };
  },
  computed: {
    normalizedCategories() {
      if (!this.categories) return [];
      if (Array.isArray(this.categories)) {
        return this.categories;
      }
      if (this.categories.data && Array.isArray(this.categories.data)) {
        return this.categories.data;
      }
      return Object.values(this.categories);
    },
    wordCount() {
      const words = this.form.content.trim().split(/\s+/).filter((word) => word.length > 0);
      return words.length;
    },
    readingTime() {
      const wordsPerMinute = 200;
      const words = this.wordCount;
      return Math.max(1, Math.ceil(words / wordsPerMinute));
    }
  },
  methods: {
    handleImageUpload(event) {
      const file = event.target.files[0];
      if (file) {
        if (file.size > 2 * 1024 * 1024) {
          alert("Размер файла не должен превышать 2MB");
          event.target.value = "";
          return;
        }
        const validTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
        if (!validTypes.includes(file.type)) {
          alert("Допустимые форматы: JPG, PNG, GIF, WEBP");
          event.target.value = "";
          return;
        }
        this.imageFile = file;
        this.form.image = file;
        const reader = new FileReader();
        reader.onload = (e) => {
          this.imagePreview = e.target.result;
        };
        reader.readAsDataURL(file);
        if (this.form.delete_image) {
          this.form.delete_image = false;
        }
      }
    },
    removeImage() {
      this.imagePreview = null;
      this.imageFile = null;
      this.form.image = null;
      const fileInput = document.getElementById("image-upload");
      if (fileInput) {
        fileInput.value = "";
      }
      if (this.article?.image) {
        this.form.delete_image = true;
      }
    },
    saveDraft() {
      this.form.is_published = false;
      this.submit();
    },
    submit() {
      if (this.article) {
        this.form.put(route("articles.update", { article: this.article.id }), {
          preserveScroll: true,
          onSuccess: () => {
            this.form.reset();
          }
        });
      } else {
        this.form.post(route("articles.store"), {
          preserveScroll: true,
          onSuccess: () => {
            this.form.reset();
          }
        });
      }
    }
  }
};
function _sfc_ssrRender$8(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_Link = resolveComponent("Link");
  _push(`<div${ssrRenderAttrs(_attrs)}><form><div class="mb-6"><label for="title" class="block text-sm font-medium text-gray-700 mb-1"> Заголовок * </label><input id="title"${ssrRenderAttr("value", $data.form.title)} type="text" class="${ssrRenderClass([{ "border-red-500": $data.form.errors.title }, "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"])}" placeholder="Введите заголовок статьи" required>`);
  if ($data.form.errors.title) {
    _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate($data.form.errors.title)}</p>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div><div class="mb-6"><label for="category_id" class="block text-sm font-medium text-gray-700 mb-1"> Категория * </label><select id="category_id" class="${ssrRenderClass([{ "border-red-500": $data.form.errors.category_id }, "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200"])}" required><option value="" disabled${ssrIncludeBooleanAttr(Array.isArray($data.form.category_id) ? ssrLooseContain($data.form.category_id, "") : ssrLooseEqual($data.form.category_id, "")) ? " selected" : ""}>Выберите категорию</option><!--[-->`);
  ssrRenderList($options.normalizedCategories, (category) => {
    _push(`<option${ssrRenderAttr("value", category.id)}${ssrIncludeBooleanAttr(Array.isArray($data.form.category_id) ? ssrLooseContain($data.form.category_id, category.id) : ssrLooseEqual($data.form.category_id, category.id)) ? " selected" : ""}>${ssrInterpolate(category.name)}</option>`);
  });
  _push(`<!--]--></select>`);
  if ($data.form.errors.category_id) {
    _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate($data.form.errors.category_id)}</p>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div><div class="mb-6"><label class="block text-sm font-medium text-gray-700 mb-1"> Изображение </label>`);
  if ($data.imagePreview) {
    _push(`<div class="mb-4"><div class="relative inline-block"><img${ssrRenderAttr("src", $data.imagePreview)} alt="Preview" class="w-64 h-48 object-cover rounded-lg"><button type="button" class="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors duration-200"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></div></div>`);
  } else {
    _push(`<!---->`);
  }
  if ($props.article?.image && !$data.imagePreview) {
    _push(`<div class="mb-4"><img${ssrRenderAttr("src", $props.article.image)} alt="Current" class="w-64 h-48 object-cover rounded-lg"><div class="mt-2 flex items-center"><input id="delete_image"${ssrIncludeBooleanAttr(Array.isArray($data.form.delete_image) ? ssrLooseContain($data.form.delete_image, null) : $data.form.delete_image) ? " checked" : ""} type="checkbox" class="rounded border-gray-300 text-primary-600 focus:ring-primary-500 transition-colors duration-200"><label for="delete_image" class="ml-2 text-sm text-red-600"> Удалить изображение </label></div></div>`);
  } else {
    _push(`<!---->`);
  }
  _push(`<div class="flex items-center"><label for="image-upload" class="cursor-pointer bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg border border-gray-300 text-gray-700 transition-colors duration-200 flex items-center"><svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg> ${ssrInterpolate($data.imagePreview ? "Изменить изображение" : $props.article?.image ? "Изменить изображение" : "Загрузить изображение")}</label><input id="image-upload" type="file" accept="image/*" class="hidden">`);
  if ($data.imageFile) {
    _push(`<span class="ml-3 text-sm text-gray-500">${ssrInterpolate($data.imageFile.name)}</span>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div>`);
  if ($data.form.errors.image) {
    _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate($data.form.errors.image)}</p>`);
  } else {
    _push(`<!---->`);
  }
  _push(`<p class="mt-1 text-sm text-gray-500"> Максимальный размер: 2MB. Допустимые форматы: JPG, PNG, GIF, WEBP </p></div><div class="mb-6"><label for="content" class="block text-sm font-medium text-gray-700 mb-1"> Содержимое * </label><textarea id="content" rows="12" class="${ssrRenderClass([{ "border-red-500": $data.form.errors.content }, "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent font-mono transition-colors duration-200"])}" placeholder="Напишите содержимое статьи..." required>${ssrInterpolate($data.form.content)}</textarea>`);
  if ($data.form.errors.content) {
    _push(`<p class="mt-1 text-sm text-red-600">${ssrInterpolate($data.form.errors.content)}</p>`);
  } else {
    _push(`<!---->`);
  }
  _push(`<div class="mt-2 text-sm text-gray-500">${ssrInterpolate($options.wordCount)} слов, примерно ${ssrInterpolate($options.readingTime)} мин чтения </div></div><div class="mb-6"><label class="flex items-center"><input${ssrIncludeBooleanAttr(Array.isArray($data.form.is_published) ? ssrLooseContain($data.form.is_published, null) : $data.form.is_published) ? " checked" : ""} type="checkbox" class="rounded border-gray-300 text-primary-600 shadow-sm focus:border-primary-300 focus:ring focus:ring-primary-200 focus:ring-opacity-50 transition-colors duration-200"><span class="ml-2 text-sm text-gray-700"> Опубликовать сразу </span></label></div><div class="flex items-center justify-between pt-6 border-t border-gray-200"><div>`);
  _push(ssrRenderComponent(_component_Link, {
    href: $props.article ? _ctx.route("articles.show", { article: $props.article.id }) : _ctx.route("articles.index"),
    class: "px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-colors duration-200"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(` Отмена `);
      } else {
        return [
          createTextVNode(" Отмена ")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div><div class="flex items-center space-x-3"><button type="button" class="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-colors duration-200"${ssrIncludeBooleanAttr($data.form.processing) ? " disabled" : ""}> Сохранить черновик </button><button type="submit" class="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200 flex items-center"${ssrIncludeBooleanAttr($data.form.processing) ? " disabled" : ""}>`);
  if (!$data.form.processing) {
    _push(`<svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>`);
  } else {
    _push(`<!---->`);
  }
  if ($data.form.processing) {
    _push(`<span>Сохранение...</span>`);
  } else {
    _push(`<span>${ssrInterpolate($props.article ? "Обновить статью" : "Опубликовать")}</span>`);
  }
  _push(`</button></div></div></form></div>`);
}
const _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ArticleForm.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
const ArticleForm = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["ssrRender", _sfc_ssrRender$8]]);
const _sfc_main$7 = {
  components: {
    AppLayout,
    ArticleForm
  },
  props: {
    categories: [Array, Object]
  }
};
function _sfc_ssrRender$7(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_AppLayout = resolveComponent("AppLayout");
  const _component_ArticleForm = resolveComponent("ArticleForm");
  _push(ssrRenderComponent(_component_AppLayout, _attrs, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8"${_scopeId}><h1 class="text-3xl font-bold text-gray-900 mb-8"${_scopeId}>Создать статью</h1>`);
        _push2(ssrRenderComponent(_component_ArticleForm, { categories: $props.categories }, null, _parent2, _scopeId));
        _push2(`</div>`);
      } else {
        return [
          createVNode("div", { class: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8" }, [
            createVNode("h1", { class: "text-3xl font-bold text-gray-900 mb-8" }, "Создать статью"),
            createVNode(_component_ArticleForm, { categories: $props.categories }, null, 8, ["categories"])
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Articles/Create.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const Create = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["ssrRender", _sfc_ssrRender$7]]);
const __vite_glob_0_0 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Create
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$6 = {
  components: {
    AppLayout,
    ArticleForm
  },
  props: {
    article: Object,
    categories: [Array, Object]
  }
};
function _sfc_ssrRender$6(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_AppLayout = resolveComponent("AppLayout");
  const _component_ArticleForm = resolveComponent("ArticleForm");
  _push(ssrRenderComponent(_component_AppLayout, _attrs, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8"${_scopeId}><h1 class="text-3xl font-bold text-gray-900 mb-8"${_scopeId}>Редактировать статью</h1>`);
        _push2(ssrRenderComponent(_component_ArticleForm, {
          article: $props.article,
          categories: $props.categories
        }, null, _parent2, _scopeId));
        _push2(`</div>`);
      } else {
        return [
          createVNode("div", { class: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8" }, [
            createVNode("h1", { class: "text-3xl font-bold text-gray-900 mb-8" }, "Редактировать статью"),
            createVNode(_component_ArticleForm, {
              article: $props.article,
              categories: $props.categories
            }, null, 8, ["article", "categories"])
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Articles/Edit.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const Edit = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["ssrRender", _sfc_ssrRender$6]]);
const __vite_glob_0_1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Edit
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$5 = {
  name: "ArticleList",
  components: {
    Link
  },
  props: {
    articles: {
      type: Object,
      default: () => ({ data: [], links: [] })
    },
    categories: [Array, Object],
    filters: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      localFilters: {
        search: this.filters?.search || "",
        category: this.filters?.category || "",
        sort: this.filters?.sort || "newest"
      },
      searchTimeout: null
    };
  },
  computed: {
    normalizedCategories() {
      if (!this.categories) return [];
      if (Array.isArray(this.categories)) {
        return this.categories;
      }
      if (this.categories.data && Array.isArray(this.categories.data)) {
        return this.categories.data;
      }
      return Object.values(this.categories);
    }
  },
  methods: {
    formatDate(dateString) {
      if (!dateString) return "";
      const date = new Date(dateString);
      const options = { day: "numeric", month: "short", year: "numeric" };
      return date.toLocaleDateString("ru-RU", options);
    },
    debounceSearch() {
      if (this.searchTimeout) {
        clearTimeout(this.searchTimeout);
      }
      this.searchTimeout = setTimeout(() => {
        this.applyFilters();
      }, 500);
    },
    applyFilters() {
      const params = { ...this.localFilters };
      Object.keys(params).forEach((key) => {
        if (params[key] === "" || params[key] === null || params[key] === void 0) {
          delete params[key];
        }
      });
      router.get(route("articles.index"), params, {
        preserveState: true,
        preserveScroll: true,
        replace: true
      });
    },
    resetFilters() {
      this.localFilters = {
        search: "",
        category: "",
        sort: "newest"
      };
      this.applyFilters();
    }
  }
};
function _sfc_ssrRender$5(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_Link = resolveComponent("Link");
  _push(`<div${ssrRenderAttrs(_attrs)} data-v-fd367d12><div class="bg-white rounded-lg shadow-md p-6 mb-6" data-v-fd367d12><div class="grid grid-cols-1 md:grid-cols-3 gap-4" data-v-fd367d12><div data-v-fd367d12><label class="block text-sm font-medium text-gray-700 mb-1" data-v-fd367d12>Поиск</label><input${ssrRenderAttr("value", $data.localFilters.search)} type="text" placeholder="Поиск статей..." class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200" data-v-fd367d12></div><div data-v-fd367d12><label class="block text-sm font-medium text-gray-700 mb-1" data-v-fd367d12>Категория</label><select class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200" data-v-fd367d12><option value="" data-v-fd367d12${ssrIncludeBooleanAttr(Array.isArray($data.localFilters.category) ? ssrLooseContain($data.localFilters.category, "") : ssrLooseEqual($data.localFilters.category, "")) ? " selected" : ""}>Все категории</option><!--[-->`);
  ssrRenderList($options.normalizedCategories, (category) => {
    _push(`<option${ssrRenderAttr("value", category.id)} data-v-fd367d12${ssrIncludeBooleanAttr(Array.isArray($data.localFilters.category) ? ssrLooseContain($data.localFilters.category, category.id) : ssrLooseEqual($data.localFilters.category, category.id)) ? " selected" : ""}>${ssrInterpolate(category.name)}</option>`);
  });
  _push(`<!--]--></select></div><div data-v-fd367d12><label class="block text-sm font-medium text-gray-700 mb-1" data-v-fd367d12>Сортировка</label><select class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-colors duration-200" data-v-fd367d12><option value="newest" data-v-fd367d12${ssrIncludeBooleanAttr(Array.isArray($data.localFilters.sort) ? ssrLooseContain($data.localFilters.sort, "newest") : ssrLooseEqual($data.localFilters.sort, "newest")) ? " selected" : ""}>Сначала новые</option><option value="oldest" data-v-fd367d12${ssrIncludeBooleanAttr(Array.isArray($data.localFilters.sort) ? ssrLooseContain($data.localFilters.sort, "oldest") : ssrLooseEqual($data.localFilters.sort, "oldest")) ? " selected" : ""}>Сначала старые</option><option value="popular" data-v-fd367d12${ssrIncludeBooleanAttr(Array.isArray($data.localFilters.sort) ? ssrLooseContain($data.localFilters.sort, "popular") : ssrLooseEqual($data.localFilters.sort, "popular")) ? " selected" : ""}>Популярные</option></select></div></div></div>`);
  if ($props.articles.data && $props.articles.data.length > 0) {
    _push(`<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-v-fd367d12><!--[-->`);
    ssrRenderList($props.articles.data, (article) => {
      _push(`<div class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300" data-v-fd367d12>`);
      if (article.image) {
        _push(`<div class="h-48 overflow-hidden" data-v-fd367d12><img${ssrRenderAttr("src", article.image)}${ssrRenderAttr("alt", article.title)} class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" data-v-fd367d12></div>`);
      } else {
        _push(`<div class="h-48 bg-gray-200 flex items-center justify-center" data-v-fd367d12><svg class="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-fd367d12><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" data-v-fd367d12></path></svg></div>`);
      }
      _push(`<div class="p-6" data-v-fd367d12><div class="mb-3" data-v-fd367d12><span class="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-primary-100 text-primary-800" data-v-fd367d12>${ssrInterpolate(article.category?.name || "Без категории")}</span></div><h3 class="text-xl font-bold text-gray-900 mb-3" data-v-fd367d12>`);
      _push(ssrRenderComponent(_component_Link, {
        href: _ctx.route("articles.show", { article: article.id }),
        class: "hover:text-primary-600 transition-colors duration-200"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(article.title)}`);
          } else {
            return [
              createTextVNode(toDisplayString(article.title), 1)
            ];
          }
        }),
        _: 2
      }, _parent));
      _push(`</h3><p class="text-gray-600 mb-4 line-clamp-3" data-v-fd367d12>${ssrInterpolate(article.excerpt || "Нет описания")}</p><div class="flex items-center justify-between text-sm text-gray-500" data-v-fd367d12><div class="flex items-center space-x-2" data-v-fd367d12><span data-v-fd367d12>${ssrInterpolate(article.author?.name || "Неизвестный автор")}</span><span data-v-fd367d12>•</span><span data-v-fd367d12>${ssrInterpolate($options.formatDate(article.created_at))}</span></div><div class="flex items-center space-x-3" data-v-fd367d12><span class="flex items-center" data-v-fd367d12><svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-fd367d12><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" data-v-fd367d12></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" data-v-fd367d12></path></svg> ${ssrInterpolate(article.views || 0)}</span><span class="flex items-center" data-v-fd367d12><svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-fd367d12><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" data-v-fd367d12></path></svg> ${ssrInterpolate(article.comments_count || 0)}</span></div></div></div></div>`);
    });
    _push(`<!--]--></div>`);
  } else {
    _push(`<div class="text-center py-12" data-v-fd367d12><svg class="w-16 h-16 mx-auto text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" data-v-fd367d12><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" data-v-fd367d12></path></svg><h3 class="mt-4 text-lg font-medium text-gray-900" data-v-fd367d12>Статьи не найдены</h3><p class="mt-2 text-gray-600" data-v-fd367d12>Попробуйте изменить параметры поиска</p><button class="mt-4 px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200" data-v-fd367d12> Сбросить фильтры </button></div>`);
  }
  if ($props.articles.links && $props.articles.links.length > 3) {
    _push(`<div class="mt-8" data-v-fd367d12><div class="flex flex-col sm:flex-row items-center justify-between" data-v-fd367d12><div class="text-sm text-gray-700 mb-4 sm:mb-0" data-v-fd367d12>`);
    if ($props.articles.from && $props.articles.to && $props.articles.total) {
      _push(`<span data-v-fd367d12> Показано с ${ssrInterpolate($props.articles.from)} по ${ssrInterpolate($props.articles.to)} из ${ssrInterpolate($props.articles.total)}</span>`);
    } else {
      _push(`<!---->`);
    }
    _push(`</div><div class="flex space-x-1" data-v-fd367d12><!--[-->`);
    ssrRenderList($props.articles.links, (link, key) => {
      _push(`<!--[-->`);
      if (link.url) {
        _push(ssrRenderComponent(_component_Link, {
          key,
          href: link.url,
          class: ["px-3 py-2 border rounded-lg transition-colors duration-200", {
            "border-primary-500 bg-primary-50 text-primary-600": link.active,
            "border-gray-300 text-gray-700 hover:bg-gray-50": !link.active
          }]
        }, null, _parent));
      } else {
        _push(`<span class="px-3 py-2 text-gray-500" data-v-fd367d12>${link.label ?? ""}</span>`);
      }
      _push(`<!--]-->`);
    });
    _push(`<!--]--></div></div></div>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div>`);
}
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ArticleList.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const ArticleList = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["ssrRender", _sfc_ssrRender$5], ["__scopeId", "data-v-fd367d12"]]);
const _sfc_main$4 = {
  name: "ArticlesIndex",
  components: {
    AppLayout,
    ArticleList,
    Link
  },
  props: {
    articles: Object,
    categories: [Array, Object],
    filters: Object
  },
  computed: {
    authUser() {
      return this.$page?.props?.auth?.user;
    }
  }
};
function _sfc_ssrRender$4(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_AppLayout = resolveComponent("AppLayout");
  const _component_Link = resolveComponent("Link");
  const _component_ArticleList = resolveComponent("ArticleList");
  _push(ssrRenderComponent(_component_AppLayout, _attrs, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"${_scopeId}><div class="flex justify-between items-center mb-8"${_scopeId}><h1 class="text-3xl font-bold text-gray-900"${_scopeId}>Статьи</h1>`);
        if ($options.authUser) {
          _push2(ssrRenderComponent(_component_Link, {
            href: _ctx.route("articles.create"),
            class: "px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200 flex items-center"
          }, {
            default: withCtx((_2, _push3, _parent3, _scopeId2) => {
              if (_push3) {
                _push3(`<svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"${_scopeId2}></path></svg> Новая статья `);
              } else {
                return [
                  (openBlock(), createBlock("svg", {
                    class: "w-5 h-5 mr-2",
                    fill: "none",
                    stroke: "currentColor",
                    viewBox: "0 0 24 24"
                  }, [
                    createVNode("path", {
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "stroke-width": "2",
                      d: "M12 4v16m8-8H4"
                    })
                  ])),
                  createTextVNode(" Новая статья ")
                ];
              }
            }),
            _: 1
          }, _parent2, _scopeId));
        } else {
          _push2(`<!---->`);
        }
        _push2(`</div>`);
        _push2(ssrRenderComponent(_component_ArticleList, {
          articles: $props.articles,
          categories: $props.categories,
          filters: $props.filters
        }, null, _parent2, _scopeId));
        _push2(`</div>`);
      } else {
        return [
          createVNode("div", { class: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" }, [
            createVNode("div", { class: "flex justify-between items-center mb-8" }, [
              createVNode("h1", { class: "text-3xl font-bold text-gray-900" }, "Статьи"),
              $options.authUser ? (openBlock(), createBlock(_component_Link, {
                key: 0,
                href: _ctx.route("articles.create"),
                class: "px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200 flex items-center"
              }, {
                default: withCtx(() => [
                  (openBlock(), createBlock("svg", {
                    class: "w-5 h-5 mr-2",
                    fill: "none",
                    stroke: "currentColor",
                    viewBox: "0 0 24 24"
                  }, [
                    createVNode("path", {
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "stroke-width": "2",
                      d: "M12 4v16m8-8H4"
                    })
                  ])),
                  createTextVNode(" Новая статья ")
                ]),
                _: 1
              }, 8, ["href"])) : createCommentVNode("", true)
            ]),
            createVNode(_component_ArticleList, {
              articles: $props.articles,
              categories: $props.categories,
              filters: $props.filters
            }, null, 8, ["articles", "categories", "filters"])
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Articles/Index.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const Index = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["ssrRender", _sfc_ssrRender$4]]);
const __vite_glob_0_2 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Index
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$3 = {
  name: "ArticleDetail",
  components: {
    Link
  },
  props: {
    article: {
      type: Object,
      required: true
    }
  },
  computed: {
    formattedDate() {
      if (!this.article.created_at) return "";
      const date = new Date(this.article.created_at);
      return date.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    },
    canEdit() {
      const user = this.$page?.props?.auth?.user;
      if (!user) return false;
      return user.id === this.article.author_id || user.is_admin === true;
    }
  },
  methods: {
    deleteArticle() {
      if (confirm("Вы уверены, что хотите удалить эту статью?")) {
        router.delete(route("articles.destroy", { article: this.article.id }), {
          onSuccess: () => {
          }
        });
      }
    }
  }
};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_Link = resolveComponent("Link");
  _push(`<div${ssrRenderAttrs(_attrs)}><nav class="mb-6"><ol class="flex items-center space-x-2 text-sm text-gray-600"><li>`);
  _push(ssrRenderComponent(_component_Link, {
    href: _ctx.route("articles.index"),
    class: "hover:text-primary-600 transition-colors duration-200"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(` Статьи `);
      } else {
        return [
          createTextVNode(" Статьи ")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</li><li>/</li><li class="text-gray-900 font-medium truncate">${ssrInterpolate($props.article.title)}</li></ol></nav><article class="bg-white rounded-lg shadow-md overflow-hidden mb-8">`);
  if ($props.article.image) {
    _push(`<div class="h-96 overflow-hidden"><img${ssrRenderAttr("src", $props.article.image)}${ssrRenderAttr("alt", $props.article.title)} class="w-full h-full object-cover"></div>`);
  } else {
    _push(`<div class="h-48 bg-gray-200 flex items-center justify-center"><svg class="w-20 h-20 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg></div>`);
  }
  _push(`<div class="p-8"><h1 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">${ssrInterpolate($props.article.title)}</h1><div class="flex flex-wrap items-center gap-4 mb-8 pb-8 border-b border-gray-200"><div class="flex items-center"><div class="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mr-3"><svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg></div><div><p class="font-medium text-gray-900">${ssrInterpolate($props.article.author?.name || "Неизвестный автор")}</p><p class="text-sm text-gray-500">${ssrInterpolate($options.formattedDate)}</p></div></div>`);
  if ($props.article.category) {
    _push(`<div class="flex items-center"><svg class="w-5 h-5 text-gray-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path></svg><span class="text-primary-600 font-medium">${ssrInterpolate($props.article.category.name)}</span></div>`);
  } else {
    _push(`<!---->`);
  }
  _push(`<div class="flex items-center space-x-4"><div class="flex items-center text-gray-600"><svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg><span>${ssrInterpolate($props.article.views || 0)}</span></div><div class="flex items-center text-gray-600"><svg class="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg><span>${ssrInterpolate($props.article.comments_count || 0)}</span></div></div></div><div class="mb-8"><div class="text-gray-700 leading-relaxed whitespace-pre-line prose max-w-none">${ssrInterpolate($props.article.content)}</div></div>`);
  if ($options.canEdit) {
    _push(`<div class="flex items-center space-x-3 pt-6 border-t border-gray-200">`);
    _push(ssrRenderComponent(_component_Link, {
      href: _ctx.route("articles.edit", { article: $props.article.id }),
      class: "px-4 py-2 bg-yellow-500 text-white rounded-lg font-medium hover:bg-yellow-600 transition-colors duration-200 flex items-center"
    }, {
      default: withCtx((_, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(`<svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"${_scopeId}></path></svg> Редактировать `);
        } else {
          return [
            (openBlock(), createBlock("svg", {
              class: "w-4 h-4 mr-2",
              fill: "none",
              stroke: "currentColor",
              viewBox: "0 0 24 24"
            }, [
              createVNode("path", {
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "stroke-width": "2",
                d: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              })
            ])),
            createTextVNode(" Редактировать ")
          ];
        }
      }),
      _: 1
    }, _parent));
    _push(`<button class="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors duration-200 flex items-center"><svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg> Удалить </button></div>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div></article></div>`);
}
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Components/ArticleDetail.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const ArticleDetail = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["ssrRender", _sfc_ssrRender$3]]);
const _sfc_main$2 = {
  components: {
    AppLayout,
    ArticleDetail
  },
  props: {
    article: Object
  }
};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_AppLayout = resolveComponent("AppLayout");
  const _component_ArticleDetail = resolveComponent("ArticleDetail");
  _push(ssrRenderComponent(_component_AppLayout, _attrs, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`<div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8"${_scopeId}>`);
        _push2(ssrRenderComponent(_component_ArticleDetail, { article: $props.article }, null, _parent2, _scopeId));
        _push2(`</div>`);
      } else {
        return [
          createVNode("div", { class: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8" }, [
            createVNode(_component_ArticleDetail, { article: $props.article }, null, 8, ["article"])
          ])
        ];
      }
    }),
    _: 1
  }, _parent));
}
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Articles/Show.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const Show = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["ssrRender", _sfc_ssrRender$2]]);
const __vite_glob_0_3 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Show
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main$1 = {
  components: {
    Link
  },
  data() {
    return {
      form: useForm({
        email: "",
        password: "",
        remember: false
      })
    };
  },
  methods: {
    submit() {
      this.form.post(route("login"), {
        onFinish: () => this.form.reset("password")
      });
    }
  }
};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_Link = resolveComponent("Link");
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8" }, _attrs))}><div class="sm:mx-auto sm:w-full sm:max-w-md"><h2 class="mt-6 text-center text-3xl font-bold text-gray-900"> Вход в аккаунт </h2></div><div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md"><div class="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10"><form><div class="mb-6"><label for="email" class="block text-sm font-medium text-gray-700"> Email </label><input id="email"${ssrRenderAttr("value", $data.form.email)} type="email" class="${ssrRenderClass([{ "border-red-500": $data.form.errors.email }, "mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"])}" required>`);
  if ($data.form.errors.email) {
    _push(`<p class="mt-2 text-sm text-red-600">${ssrInterpolate($data.form.errors.email)}</p>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div><div class="mb-6"><label for="password" class="block text-sm font-medium text-gray-700"> Пароль </label><input id="password"${ssrRenderAttr("value", $data.form.password)} type="password" class="${ssrRenderClass([{ "border-red-500": $data.form.errors.password }, "mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"])}" required>`);
  if ($data.form.errors.password) {
    _push(`<p class="mt-2 text-sm text-red-600">${ssrInterpolate($data.form.errors.password)}</p>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div><div class="flex items-center justify-between mb-6"><div class="flex items-center"><input id="remember"${ssrIncludeBooleanAttr(Array.isArray($data.form.remember) ? ssrLooseContain($data.form.remember, null) : $data.form.remember) ? " checked" : ""} type="checkbox" class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded transition-colors duration-200"><label for="remember" class="ml-2 block text-sm text-gray-900"> Запомнить меня </label></div></div><div><button type="submit" class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors duration-200"${ssrIncludeBooleanAttr($data.form.processing) ? " disabled" : ""}>${ssrInterpolate($data.form.processing ? "Вход..." : "Войти")}</button></div><div class="mt-6"><div class="relative"><div class="absolute inset-0 flex items-center"><div class="w-full border-t border-gray-300"></div></div><div class="relative flex justify-center text-sm"><span class="px-2 bg-white text-gray-500"> Нет аккаунта? </span></div></div><div class="mt-6">`);
  _push(ssrRenderComponent(_component_Link, {
    href: _ctx.route("register"),
    class: "w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors duration-200"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(` Зарегистрироваться `);
      } else {
        return [
          createTextVNode(" Зарегистрироваться ")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div></div></form></div></div></div>`);
}
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/auth/Login.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const Login = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["ssrRender", _sfc_ssrRender$1]]);
const __vite_glob_0_4 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Login
}, Symbol.toStringTag, { value: "Module" }));
const _sfc_main = {
  components: {
    Link
  },
  data() {
    return {
      form: useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: ""
      })
    };
  },
  methods: {
    submit() {
      this.form.post(route("register"), {
        onFinish: () => this.form.reset("password", "password_confirmation")
      });
    }
  }
};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs, $props, $setup, $data, $options) {
  const _component_Link = resolveComponent("Link");
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8" }, _attrs))}><div class="sm:mx-auto sm:w-full sm:max-w-md"><h2 class="mt-6 text-center text-3xl font-bold text-gray-900"> Создать аккаунт </h2></div><div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md"><div class="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10"><form><div class="mb-6"><label for="name" class="block text-sm font-medium text-gray-700"> Имя </label><input id="name"${ssrRenderAttr("value", $data.form.name)} type="text" class="${ssrRenderClass([{ "border-red-500": $data.form.errors.name }, "mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"])}" required>`);
  if ($data.form.errors.name) {
    _push(`<p class="mt-2 text-sm text-red-600">${ssrInterpolate($data.form.errors.name)}</p>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div><div class="mb-6"><label for="email" class="block text-sm font-medium text-gray-700"> Email </label><input id="email"${ssrRenderAttr("value", $data.form.email)} type="email" class="${ssrRenderClass([{ "border-red-500": $data.form.errors.email }, "mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"])}" required>`);
  if ($data.form.errors.email) {
    _push(`<p class="mt-2 text-sm text-red-600">${ssrInterpolate($data.form.errors.email)}</p>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div><div class="mb-6"><label for="password" class="block text-sm font-medium text-gray-700"> Пароль </label><input id="password"${ssrRenderAttr("value", $data.form.password)} type="password" class="${ssrRenderClass([{ "border-red-500": $data.form.errors.password }, "mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"])}" required>`);
  if ($data.form.errors.password) {
    _push(`<p class="mt-2 text-sm text-red-600">${ssrInterpolate($data.form.errors.password)}</p>`);
  } else {
    _push(`<!---->`);
  }
  _push(`</div><div class="mb-6"><label for="password_confirmation" class="block text-sm font-medium text-gray-700"> Подтверждение пароля </label><input id="password_confirmation"${ssrRenderAttr("value", $data.form.password_confirmation)} type="password" class="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"></div><div><button type="submit" class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors duration-200"${ssrIncludeBooleanAttr($data.form.processing) ? " disabled" : ""}>${ssrInterpolate($data.form.processing ? "Регистрация..." : "Зарегистрироваться")}</button></div><div class="mt-6"><div class="relative"><div class="absolute inset-0 flex items-center"><div class="w-full border-t border-gray-300"></div></div><div class="relative flex justify-center text-sm"><span class="px-2 bg-white text-gray-500"> Уже есть аккаунт? </span></div></div><div class="mt-6">`);
  _push(ssrRenderComponent(_component_Link, {
    href: _ctx.route("login"),
    class: "w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors duration-200"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(` Войти `);
      } else {
        return [
          createTextVNode(" Войти ")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div></div></form></div></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/auth/Register.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const Register = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
const __vite_glob_0_5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Register
}, Symbol.toStringTag, { value: "Module" }));
window.axios = axios;
window.axios.defaults.headers.common["X-Requested-With"] = "XMLHttpRequest";
window.axios.defaults.withCredentials = true;
if (!window.route) {
  window.route = function(name, params = {}, absolute = true) {
    const routeMap = {
      "home": "/",
      "articles.index": "/articles",
      "articles.create": "/articles/create",
      "articles.store": "/articles",
      "articles.show": "/articles/{article}",
      "articles.edit": "/articles/{article}/edit",
      "articles.update": "/articles/{article}",
      "articles.destroy": "/articles/{article}",
      // Аутентификация
      "login": "/login",
      "logout": "/logout",
      "register": "/register",
      // Комментарии
      "comments.store": "/articles/{article}/comments",
      "comments.update": "/comments/{comment}",
      "comments.destroy": "/comments/{comment}",
      "comments.index": "/articles/{article}/comments"
    };
    let route2 = routeMap[name];
    if (!route2) {
      console.error(`Route "${name}" not found. Available routes:`, Object.keys(routeMap));
      return "#";
    }
    Object.entries(params).forEach(([key, value]) => {
      if (value !== void 0 && value !== null) {
        const placeholder = `{${key}}`;
        if (route2.includes(placeholder)) {
          route2 = route2.replace(placeholder, encodeURIComponent(value));
        }
      }
    });
    route2 = route2.replace(/{[^}]+}/g, "");
    route2 = route2.replace(/\/+/g, "/");
    if (absolute) {
      const base = window.location.protocol + "//" + window.location.host;
      return base + route2;
    }
    return route2;
  };
}
window.axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 419) {
      alert("Сессия истекла. Пожалуйста, обновите страницу.");
      window.location.reload();
    }
    return Promise.reject(error);
  }
);
const globalMixin = {
  computed: {
    $page() {
      return this.$inertia?.page || {};
    },
    authUser() {
      return this.$page.props?.auth?.user;
    },
    isAuthenticated() {
      return !!this.authUser;
    },
    isAdmin() {
      return this.authUser?.is_admin || false;
    },
    flashSuccess() {
      return this.$page.props?.flash?.success;
    },
    flashError() {
      return this.$page.props?.flash?.error;
    }
  },
  methods: {
    route(name, params = {}) {
      if (window.route) {
        try {
          return window.route(name, params);
        } catch (error) {
          console.warn("Route error:", error);
          return "#";
        }
      }
      console.warn("Route function not found");
      return "#";
    }
  }
};
createInertiaApp({
  title: (title) => title ? `${title} - ${document.title}` : document.title,
  resolve: (name) => {
    const pages = /* @__PURE__ */ Object.assign({ "./Pages/Articles/Create.vue": __vite_glob_0_0, "./Pages/Articles/Edit.vue": __vite_glob_0_1, "./Pages/Articles/Index.vue": __vite_glob_0_2, "./Pages/Articles/Show.vue": __vite_glob_0_3, "./Pages/auth/Login.vue": __vite_glob_0_4, "./Pages/auth/Register.vue": __vite_glob_0_5 });
    const paths = name.split(".");
    let component = null;
    const possiblePaths = [
      `./Pages/${name}.vue`,
      `./Pages/${paths.join("/")}.vue`,
      `./Pages/${paths[paths.length - 1]}.vue`
    ];
    for (const path of possiblePaths) {
      if (pages[path]) {
        component = pages[path];
        break;
      }
    }
    if (!component) {
      console.error(`Page ${name} not found. Tried:`, possiblePaths);
      throw new Error(`Page ${name} not found`);
    }
    return component.default ? { default: component.default } : component;
  },
  setup({ el, App, props, plugin }) {
    const app = createApp({
      render: () => h(App, props)
    }).use(plugin);
    app.mixin(globalMixin);
    app.config.globalProperties.$flash = {
      success: (message) => {
        if (props?.initialPage?.props?.flash) {
          props.initialPage.props.flash.success = message;
        }
      },
      error: (message) => {
        if (props?.initialPage?.props?.flash) {
          props.initialPage.props.flash.error = message;
        }
      }
    };
    return app.mount(el);
  },
  progress: {
    color: "#4f46e5",
    showSpinner: true
  }
});
