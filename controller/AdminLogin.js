import productModel from "../model/product.js";
import OrderModel from "../model/OrderFetch.js"; 
import Cart from "../model/Cart.js";

export const getDashboardStats = async (req, res) => {
  try {
    const products = await productModel.countDocuments();
    const users = await Cart.distinct("userId").then(
      (userIds) => userIds.length
    );
    const orderdetails = await OrderModel.countDocuments({
      orderStatus: { $ne: "Cancelled" },
    });
    const salesAgg = await OrderModel.aggregate([
      {
        $match: {
          orderStatus: { $ne: "Cancelled" },
        },
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$totalAmount" },
        },
      },
    ]);
    const totalSales = salesAgg[0]?.total || 0;
    return res.status(200).json({
      success: true,
      stats: {
        products,
        users,
        orderdetails,
        totalSales,
      },
    });
  } catch (error) {
    console.error("Dashboard Stats Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};