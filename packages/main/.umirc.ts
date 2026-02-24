import { defineConfig } from '@umijs/max';

export default defineConfig({
  antd: {},
  access: {},
  model: {},
  initialState: {},
  request: {},
  layout: {
    title: '@umijs/max',
  },
  routes: [
    {
      path: '/',
      redirect: '/home',
    },
    {
      name: '首页',
      path: '/home',
      component: './Home',
    },
    {
      name: '权限演示',
      path: '/access',
      component: './Access',
    },
    {
      name: ' CRUD 示例',
      path: '/table',
      component: './Table',
    },
    {
      name: '子应用-react',
      path: '/subapp-react/*',
      microApp: 'subapp-react'
    },
    {
      name: '子应用-vue',
      path: '/subapp-vue/*',
      microApp: 'subapp-vue'
    }
  ],
  npmClient: 'pnpm',
  qiankun: {
    master: {
      apps: [
        {
          name: 'subapp-react',
          entry: '//localhost:8001/subapp-react/',
        },
        {
          name: 'subapp-vue',
          entry: '//localhost:8002/subapp-vue/',
        },
      ],
    },
  },
});

