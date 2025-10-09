import {createOrder, getUserOrders, getAllOrders, updateOrderStatus} from '../models/order.js';

export const makeOrder = async (req, res) => {
    try{
        const userId = req.user.id;
        const {items} = req.body;

        if(!items || items.length === 0){
            return res.status(400).json({ message: "Order must contain at least one item" });
        }

        const order = await createOrder(userId, items);
        res.status(201).json(order);
    } catch(error){
        res.status(409).json({message: error.message});
    }
};

export const getMyOrders = async(req, res) => {
    try{
        const userId = req.user.id;
        const orders = await getUserOrders(userId);
        res.json(orders);
    } catch(error){
        res.status(500).json({message: error.message});
    }
}

export const getOrdersForAdmin = async(req, res) => {
    try{
        const orders = await getAllOrders();
        res.json(orders);
    } catch(error){
        res.status(500).json({message: error.message});
    }
}

export const changeOrderStatus = async(req, res) => {
    try{
        const {id} = req.params;
        const {status} = req.body;

        const updated = await updateOrderStatus(id, status);
        res.json(updated);
    } catch(error){
        res.status(400).json({message: error.message});
    }
}