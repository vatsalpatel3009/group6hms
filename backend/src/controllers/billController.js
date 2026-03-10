import Bill from '../models/Bill.js';

function generateBillNo() {
  return `BILL-${Date.now()}`;
}

export async function createBill(req, res) {
  const bill = await Bill.create({
    billNo: generateBillNo(),
    patientId: req.body.patientId,
    description: req.body.description,
    amount: req.body.amount
  });
  res.status(201).json(bill);
}

export async function getMyBills(req, res) {
  const bills = await Bill.find({ patientId: req.user._id }).sort({ createdAt: -1 });
  res.json(bills);
}

export async function getAllBills(req, res) {
  const bills = await Bill.find().populate('patientId', 'name email').sort({ createdAt: -1 });
  res.json(bills);
}
