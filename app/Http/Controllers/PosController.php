<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use App\Models\Transaction;
use App\Models\TransactionDetail;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class PosController extends Controller
{
    public function index()
    {
        $today = Carbon::today();
        
        // Calculate expected cash in drawer (Cash Sales)
        $expectedCash = Transaction::whereDate('created_at', $today)
            ->where('status', 'completed')
            ->where('payment_method', 'cash')
            ->sum('total_price');

        return Inertia::render('POS/Index', [
            'expectedCash' => (float) $expectedCash,
            'products' => Product::with(['category'])->where('is_active', true)->get(),
            'categories' => Category::all(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'cart' => 'required|array|min:1',
            'cart.*.id' => 'required|exists:products,id',
            'cart.*.qty' => 'required|integer|min:1',
            'cart.*.price' => 'required|numeric|min:0',
            'payment_method' => 'required|in:cash,qris',
            'amount_paid' => 'required|numeric|min:' . $request->total_price,
            'subtotal' => 'required|numeric|min:0',
            'tax_percentage' => 'nullable|numeric|min:0',
            'tax_amount' => 'required|numeric|min:0',
            'total_price' => 'required|numeric|min:0',
        ], [
            'amount_paid.min' => 'Jumlah bayar tidak boleh kurang dari total harga.'
        ]);

        // Validate stock
        foreach ($request->cart as $item) {
            $product = Product::find($item['id']);
            if ($product->stock < $item['qty']) {
                return redirect()->back()->with('error', "Stok {$product->name} tidak cukup (tersedia: {$product->stock})");
            }
        }

        return DB::transaction(function () use ($request) {
            $subtotal = $request->subtotal;
            $tax_percentage = $request->tax_percentage ?? 11;
            $tax_amount = $request->tax_amount;
            $total_price = $request->total_price;
            $change_amount = $request->amount_paid - $total_price;

            $invoiceNumber = 'INV-' . now()->format('YmdHis') . '-' . str_pad(random_int(1, 999), 3, '0', STR_PAD_LEFT);

            $transaction = Transaction::create([
                'user_id' => Auth::id(),
                'invoice_number' => $invoiceNumber,
                'subtotal' => $subtotal,
                'tax_percentage' => $tax_percentage,
                'tax_amount' => $tax_amount,
                'total_price' => $total_price,
                'payment_method' => $request->payment_method,
                'amount_paid' => $request->amount_paid,
                'change_amount' => $change_amount,
                'status' => 'completed',
            ]);

            foreach ($request->cart as $item) {
                TransactionDetail::create([
                    'transaction_id' => $transaction->id,
                    'product_id' => $item['id'],
                    'quantity' => $item['qty'],
                    'price_at_time' => $item['price'],
                    'subtotal' => $item['price'] * $item['qty'],
                ]);

                // Decrement stock in products table
                Product::where('id', $item['id'])->decrement('stock', $item['qty']);
            }

            return redirect()->back()->with('success', 'Transaksi Berhasil!');
        });
    }
}
