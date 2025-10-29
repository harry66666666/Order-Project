Page({
  data: {
    orders: [],
    activeTab: 'pending', // 当前激活的标签页
    pendingOrders: [],    // 待支付订单
    completedOrders: [] ,  // 已完成订单
    selectedOrders: [],    // 选中的订单ID数组
    isBatchMode: false,    // 是否处于批量选择模式
    showCompletedPopup: false,
    currentCompletedOrder: null
  },
  
  onLoad: function(options) {
    this.loadOrders();
  },
  
  onShow: function() {
    this.loadOrders();
  },
  
  loadOrders: function() {
    const orders = wx.getStorageSync('orders') || [];
    const pendingOrders = orders.filter(order => order.status === '待支付');
    const completedOrders = orders.filter(order => order.status === '已完成');
    
    this.setData({
      orders,
      pendingOrders,
      completedOrders,
      selectedOrders: [], // 重置选中状态
      isBatchMode: false  // 退出批量模式
    });
  },
  
  // 切换标签页
  switchTab: function(e) {
    const tab = e.currentTarget.dataset.tab;
    this.setData({ activeTab: tab });
  },
  
  // 查看订单详情
  viewOrderDetail: function(e) {
    const orderId = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/order/order-detail?id=${orderId}`
    });
  },
  
  // 支付订单
  payOrder: function(e) {
    const orderId = e.currentTarget.dataset.id;
    wx.showLoading({ title: '支付中...' });
    
    // 模拟支付过程
    setTimeout(() => {
      wx.hideLoading();
      
      // 更新订单状态
      const orders = wx.getStorageSync('orders') || [];
      const updatedOrders = orders.map(order => {
        if (order.id === orderId) {
          return { ...order, status: '已完成' };
        }
        return order;
      });
      
      wx.setStorageSync('orders', updatedOrders);
      
      // 重新加载订单
      this.loadOrders();
      
      wx.showToast({
        title: '支付成功',
        icon: 'success'
      });
    }, 2000);
  },
  
  // 取消订单
  cancelOrder: function(e) {
    const orderId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认取消',
      content: '确定要取消此订单吗？',
      success: (res) => {
        if (res.confirm) {
          // 更新订单状态
          const orders = wx.getStorageSync('orders') || [];
          const updatedOrders = orders.map(order => {
            if (order.id === orderId) {
              return { ...order, status: '已取消' };
            }
            return order;
          });
          
          wx.setStorageSync('orders', updatedOrders);
          
          // 重新加载订单
          this.loadOrders();
          
          wx.showToast({
            title: '订单已取消',
            icon: 'success'
          });
        }
      }
    });
  },

  // 删除已完成订单
  deleteOrder: function(e) {
    const orderId = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除此订单吗？删除后不可恢复',
      success: (res) => {
        if (res.confirm) {
          // 从存储中删除订单
          const orders = wx.getStorageSync('orders') || [];
          const updatedOrders = orders.filter(order => order.id !== orderId);
          
          wx.setStorageSync('orders', updatedOrders);
          
          // 重新加载订单
          this.loadOrders();
          
          wx.showToast({
            title: '订单已删除',
            icon: 'success'
          });
        }
      }
    });
  },
  showCompletedDetail: function(e) {
    const orderId = e.currentTarget.dataset.id;
    const order = this.data.completedOrders.find(item => item.id === orderId);
    if (order) {
      this.setData({
        currentCompletedOrder: order,
        showCompletedPopup: true
      });
    }
  },
   // 进入/退出批量选择模式
   toggleBatchMode: function() {
    this.setData({
      isBatchMode: !this.data.isBatchMode,
      selectedOrders: [] // 切换模式时清空选择
    });
  },
  
  // 切换订单选择状态
  toggleOrderSelection: function(e) {
    const orderId = e.currentTarget.dataset.id;
    let selectedOrders = this.data.selectedOrders;
    
    if (selectedOrders.includes(orderId)) {
      selectedOrders = selectedOrders.filter(id => id !== orderId);
    } else {
      selectedOrders = [...selectedOrders, orderId];
    }
    
    this.setData({
      selectedOrders: selectedOrders
    });
  },
  
  // 批量删除订单
  batchDeleteOrders: function() {
    if (this.data.selectedOrders.length === 0) {
      wx.showToast({
        title: '请选择要删除的订单',
        icon: 'none'
      });
      return;
    }
    
    wx.showModal({
      title: '确认删除',
      content: `确定要删除选中的${this.data.selectedOrders.length}个订单吗？删除后不可恢复`,
      success: (res) => {
        if (res.confirm) {
          const orders = wx.getStorageSync('orders') || [];
          const updatedOrders = orders.filter(order => !this.data.selectedOrders.includes(order.id));
          
          wx.setStorageSync('orders', updatedOrders);
          
          this.loadOrders();
          
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          });
        }
      }
    });
  }

});