import mongoose, { Schema, Document } from 'mongoose';

export interface IAddress extends Document {
  _id: mongoose.Types.ObjectId;
  user: mongoose.Types.ObjectId;
  title: string;
  address: string;
  city: string;
  postalCode?: string;
  location: {
    type: 'Point';
    coordinates: [number, number]; // [longitude, latitude]
  };
  isDefault: boolean;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AddressSchema = new Schema<IAddress>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'کاربر الزامی است'],
    },
    title: {
      type: String,
      required: [true, 'عنوان آدرس الزامی است'],
      trim: true,
    },
    address: {
      type: String,
      required: [true, 'آدرس الزامی است'],
      trim: true,
    },
    city: {
      type: String,
      required: [true, 'شهر الزامی است'],
      trim: true,
    },
    postalCode: {
      type: String,
      trim: true,
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number],
        default: [0, 0],
      },
    },
    isDefault: {
      type: Boolean,
      default: false,
    },
    notes: {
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

// فقط یک آدرس می‌تواند پیش‌فرض باشد
AddressSchema.pre('save', async function(next) {
  if (this.isDefault) {
    try {
      await mongoose.model('Address').updateMany(
        { user: this.user, _id: { $ne: this._id } },
        { $set: { isDefault: false } }
      );
    } catch (error: any) {
      next(error);
    }
  }
  next();
});

// ایندکس‌ها
AddressSchema.index({ user: 1 });
AddressSchema.index({ location: '2dsphere' });
AddressSchema.index({ isDefault: 1 });
AddressSchema.index({ city: 1 });

export const Address = mongoose.models.Address || mongoose.model<IAddress>('Address', AddressSchema);