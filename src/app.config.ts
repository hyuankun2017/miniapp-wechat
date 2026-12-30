export default defineAppConfig({
  pages: [
    'pages/login/index',
    'pages/orders/index',
    'pages/todos/index',
    'pages/mine/index',
    'pages/order-detail/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#ffffff',
    navigationBarTitleText: '小程序发布平台',
    navigationBarTextStyle: 'black',
    backgroundColor: '#f5f6f7'
  },
  tabBar: {
    color: '#86909c',
    selectedColor: '#165dff',
    backgroundColor: '#ffffff',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/orders/index',
        text: '发布单',
        iconPath: 'assets/tabbar/orders.svg',
        selectedIconPath: 'assets/tabbar/orders-selected.svg'
      },
      {
        pagePath: 'pages/todos/index',
        text: '待办',
        iconPath: 'assets/tabbar/todos.svg',
        selectedIconPath: 'assets/tabbar/todos-selected.svg'
      },
      {
        pagePath: 'pages/mine/index',
        text: '我的',
        iconPath: 'assets/tabbar/mine.svg',
        selectedIconPath: 'assets/tabbar/mine-selected.svg'
      }
    ]
  }
})
