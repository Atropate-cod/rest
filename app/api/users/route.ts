import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db/mongodb';
import { User } from '@/lib/models/User';

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();
    
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;
    
    if (email) {
      const user = await User.findOne({ email }).select('-password');
      
      if (!user) {
        return NextResponse.json(
          { success: false, error: 'کاربر یافت نشد' },
          { status: 404 }
        );
      }
      
      return NextResponse.json({ 
        success: true, 
        data: user 
      });
    }
    
    // دریافت همه کاربران با pagination
    const [users, total] = await Promise.all([
      User.find({})
        .select('-password')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      User.countDocuments(),
    ]);
    
    return NextResponse.json({ 
      success: true, 
      data: users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      }
    });
    
  } catch (error) {
    console.error('Get users error:', error);
    return NextResponse.json(
      { success: false, error: 'خطای سرور' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();
    
    const body = await request.json();
    
    // اعتبارسنجی
    if (!body.email || !body.password || !body.fullName) {
      return NextResponse.json(
        { success: false, error: 'ایمیل، رمز عبور و نام الزامی هستند' },
        { status: 400 }
      );
    }
    
    // بررسی وجود کاربر
    const existingUser = await User.findOne({ email: body.email });
    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'این ایمیل قبلاً ثبت شده است' },
        { status: 409 }
      );
    }
    
    // ایجاد کاربر
    const user = await User.create({
      fullName: body.fullName,
      email: body.email,
      phone: body.phone,
      password: body.password,
      role: body.role || 'customer',
      avatar: body.avatar,
    });
    
    // تبدیل به object و حذف password
    const userObject = user.toObject();
    delete userObject.password;
    
    return NextResponse.json({ 
      success: true, 
      data: userObject,
      message: 'کاربر با موفقیت ایجاد شد'
    }, { status: 201 });
    
  } catch (error: any) {
    console.error('Create user error:', error);
    
    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, error: 'این ایمیل یا شماره تلفن قبلاً ثبت شده است' },
        { status: 409 }
      );
    }
    
    return NextResponse.json(
      { success: false, error: error.message || 'خطای سرور' },
      { status: 500 }
    );
  }
}