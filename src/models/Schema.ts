import { Schema, model } from 'mongoose';

const PropertySchema = new Schema({
  address: { type: String, required: true },
  orgId: { type: String, required: true, index: true },
  nickname: String
});

const UnitSchema = new Schema({
  propertyId: { type: Schema.Types.ObjectId, ref: 'Property', required: true },
  unitNumber: { type: String, required: true },
  rent: { type: Number, required: true }
});

const TenantProfileSchema = new Schema({
  unitId: { type: Schema.Types.ObjectId, ref: 'Unit', required: true },
  orgId: { type: String, required: true, index: true },
  userId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true }
});

const LedgerSchema = new Schema({
  orgId: { type: String, required: true, index: true },
  tenantId: { type: Schema.Types.ObjectId, ref: 'TenantProfile', required: true },
  unitId: { type: Schema.Types.ObjectId, ref: 'Unit', required: true },
  type: { type: String, enum: ['EARN', 'ADJUST', 'REDEEM'], required: true },
  amount: { type: Number, required: true },
  memo: String,
  createdAt: { type: Date, default: Date.now }
});

export const Property = model('Property', PropertySchema);
export const Unit = model('Unit', UnitSchema);
export const TenantProfile = model('TenantProfile', TenantProfileSchema);
export const Ledger = model('Ledger', LedgerSchema);