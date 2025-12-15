import { createRouter, createWebHistory } from "vue-router";
import ChatUser from "./pages/ChatUser.vue";
import AdminUpload from "./pages/AdminUpload.vue";

const routes = [
  { path: "/", component: ChatUser },
  { path: "/admin/upload", component: AdminUpload },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
