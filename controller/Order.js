import OrderModel from "../model/OrderFetch.js";

export const createModel = async (req, res) => {
  try {
      console.log("Received Order Data:", req.body);
    const { userId, items, totalAmount, address, paymentMethod } = req.body;
    const order = new OrderModel({ userId,items,totalAmount,
      address: {
        FullName: address.FullName,
        phone: address.phone,
        address: address.address || address.Address,
        City: address.City,
        State: address.State,
        PinCode: address.PinCode,
      }, paymentMethod,});
    await order.save();
    res.status(201).json({
      success: true,
      message: "Your order has been successfully placed!",
      order,
    });
  } catch (error) {
    res.status(500).json({ message: "SERVER ERROR", Error: error.message });
  }
};


export const getOrders = async (req, res) => {
  try {
    const orders = await OrderModel.find()
      .populate("userId", "name email")
      .populate("items.productId");

    res.status(200).json({
      success: true,
      message: "Orders fetched successfully",
      orders,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const { userId } = req.params;

    const orders = await OrderModel.find({ userId })
      .populate("items.productId");

    res.status(200).json({
      success: true,
      orders,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
