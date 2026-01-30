import mongoose, { Schema, Document } from 'mongoose';

export interface IOrderItem {
  product: mongoose.Types.ObjectId;
  productName: string;
  productPrice: number;
  quantity: number;
  attributes?: any;
  totalPrice: number;
}

export interface IOrder extends Document {
  _id: mongoose.Types.ObjectId;
  orderNumber: string;
  user: mongoose.Types.ObjectId;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivering' | 'delivered' | 'cancelled';
  items: IOrderItem[];
  totalAmount: number;
  discountAmount: number;
  deliveryFee: number;
  finalAmount: number;
  paymentMethod: 'online' | 'cash' | 'wallet';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  transactionId?: string;
  deliveryAddress: {
    title: string;
    address: string;
    city: string;
    postalCode?: string;
    phone: string;
    recipient: string;
  };
  customerNotes?: string;
  adminNotes?: string;
  estimatedDeliveryTime?: Date;
  deliveredAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema = new Schema<IOrder>(
  {
    orderNumber: {
      type: String,
      required: [true, 'شماره سفارش الزامی است'],
      unique: true,
      trim: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'کاربر الزامی است'],
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'preparing', 'ready', 'delivering', 'delivered', 'cancelled'],
      default: 'pending',
    },
    items: [{
      product: {
        type: Schema.Types.ObjectId,
        ref: 'Product',
        required: true,
      },
      productName: {
        type: String,
        required: true,
      },
      productPrice: {
        type: Number,
        required: true,
        min: 0,
      },
      quantity: {
        type: Number,
        required: true,
        min: 1,
      },
      attributes: {
        type: Schema.Types.Mixed,
        default: {},
      },
      totalPrice: {
        type: Number,
        required: true,
        min: 0,
      },
    }],
    totalAmount: {
      type: Number,
      required: [true, 'مبلغ کل الزامی است'],
      min: 0,
    },
    discountAmount: {
      type: Number,
      default: 0,
      min: 0,
    },
    deliveryFee: {
      type: Number,
      default: 0,
      min: 0,
    },
    finalAmount: {
      type: Number,
      required: [true, 'مبلغ نهایی الزامی است'],
      min: 0,
    },
    paymentMethod: {
      type: String,
      enum: ['online', 'cash', 'wallet'],
      required: [true, 'روش پرداخت الزامی است'],
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded'],
      default: 'pending',
    },
    transactionId: {
      type: String,
      trim: true,
    },
    deliveryAddress: {
      title: {
        type: String,
        required: true,
      },
      address: {
        type: String,
        required: true,
      },
      city: {
        type: String,
        required: true,
      },
      postalCode: {
        type: String,
      },
      phone: {
        type: String,
        required: true,
      },
      recipient: {
        type: String,
        required: true,
      },
    },
    customerNotes: {
      type: String,
      trim: true,
    },
    adminNotes: {
      type: String,
      trim: true,
    },
    estimatedDeliveryTime: {
      type: Date,
    },
    deliveredAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// تولید شماره سفارش قبل از ذخیره
OrderSchema.pre('save', async function(next) {
  if (!this.isNew) return next();
  
  try {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    
    // شماره سفارش منحصر به فرد
    const count = await mongoose.models.Order?.countDocuments() || 0;
    this.orderNumber = `ORD-${year}${month}${day}-${(count + 1).toString().padStart(4, '0')}`;
    
    next();
  } catch (error: any) {
    next(error);
  }
});

// محاسبه مبلغ نهایی
OrderSchema.pre('save', function(next) {
  if (this.isModified('items') || this.isModified('discountAmount') || this.isModified('deliveryFee')) {
    this.finalAmount = this.totalAmount - this.discountAmount + this.deliveryFee;
  }
  next();
});

// ایندکس‌ها
OrderSchema.index({ orderNumber: 1 }, { unique: true });
OrderSchema.index({ user: 1 });
OrderSchema.index({ status: 1 });
OrderSchema.index({ paymentStatus: 1 });
OrderSchema.index({ createdAt: -1 });
OrderSchema.index({ 'deliveryAddress.city': 1 });

export const Order = mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);