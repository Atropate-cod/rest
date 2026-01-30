import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  description?: string;
  shortDescription?: string;
  price: number;
  discountPrice?: number;
  stockQuantity: number;
  sku?: string;
  images: string[];
  category: mongoose.Types.ObjectId;
  isFeatured: boolean;
  isActive: boolean;
  preparationTime?: number; // دقیقه
  calories?: number;
  rating: number;
  totalReviews: number;
  attributes: Array<{
    name: string;
    value: string;
    additionalPrice?: number;
  }>;
  ingredients: string[];
  spiceLevel?: 'mild' | 'medium' | 'spicy';
  servingSize?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, 'نام محصول الزامی است'],
      trim: true,
    },
    slug: {
      type: String,
      required: [true, 'slug الزامی است'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    shortDescription: {
      type: String,
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'قیمت الزامی است'],
      min: [0, 'قیمت نمی‌تواند منفی باشد'],
    },
    discountPrice: {
      type: Number,
      min: [0, 'قیمت تخفیف نمی‌تواند منفی باشد'],
    },
    stockQuantity: {
      type: Number,
      required: [true, 'موجودی الزامی است'],
      min: [0, 'موجودی نمی‌تواند منفی باشد'],
      default: 0,
    },
    sku: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },
    images: [{
      type: String,
      default: [],
    }],
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'دسته‌بندی الزامی است'],
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    preparationTime: {
      type: Number,
      min: [0, 'زمان آماده‌سازی نمی‌تواند منفی باشد'],
    },
    calories: {
      type: Number,
      min: [0, 'کالری نمی‌تواند منفی باشد'],
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalReviews: {
      type: Number,
      default: 0,
      min: 0,
    },
    attributes: [{
      name: {
        type: String,
        required: true,
      },
      value: {
        type: String,
        required: true,
      },
      additionalPrice: {
        type: Number,
        default: 0,
        min: 0,
      },
    }],
    ingredients: [{
      type: String,
      default: [],
    }],
    spiceLevel: {
      type: String,
      enum: ['mild', 'medium', 'spicy'],
    },
    servingSize: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// مجازی برای تخفیف
ProductSchema.virtual('hasDiscount').get(function() {
  return this.discountPrice && this.discountPrice < this.price;
});

ProductSchema.virtual('discountPercentage').get(function() {
  if (!this.discountPrice || this.discountPrice >= this.price) return 0;
  return Math.round(((this.price - this.discountPrice) / this.price) * 100);
});

// ایندکس‌ها
ProductSchema.index({ slug: 1 }, { unique: true });
ProductSchema.index({ category: 1 });
ProductSchema.index({ price: 1 });
ProductSchema.index({ isFeatured: 1 });
ProductSchema.index({ isActive: 1 });
ProductSchema.index({ rating: -1 });
ProductSchema.index({ createdAt: -1 });
ProductSchema.index({ name: 'text', description: 'text', shortDescription: 'text' });

export const Product = mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);