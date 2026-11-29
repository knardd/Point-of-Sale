<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Carbon\Carbon;

class TransactionController extends Controller
{
    public function index(Request $request)
    {
        $query = Transaction::with(['user', 'details.product.category']);

        // Filter Tanggal
        if ($request->filled('start_date') && $request->filled('end_date')) {
            $query->whereBetween('created_at', [
                Carbon::parse($request->start_date)->startOfDay(),
                Carbon::parse($request->end_date)->endOfDay(),
            ]);
        }

        // Filter Payment Method
        if ($request->filled('payment_method')) {
            $query->where('payment_method', $request->payment_method);
        }

        // Filter Status
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        // Search Invoice
        if ($request->filled('search')) {
            $query->where('invoice_number', 'like', '%' . $request->search . '%');
        }

        $transactions = $query->latest()->paginate(10)->withQueryString();

        return Inertia::render('Admin/Transaction', [
            'transactions' => $transactions,
            'filters' => $request->only(['start_date', 'end_date', 'payment_method', 'status', 'search']),
        ]);
    }

    /**
     * Membatalkan pesanan dan mengembalikan stok
     */
    public function destroy(Transaction $transaction)
    {
        if ($transaction->status === 'cancelled') {
            return redirect()->back()->with('error', 'Pesanan ini sudah dibatalkan sebelumnya.');
        }

        return DB::transaction(function () use ($transaction) {
            // Kembalikan stok untuk setiap produk
            foreach ($transaction->details as $detail) {
                $product = $detail->product;
                if ($product) {
                    $product->increment('stock', $detail->quantity);
                }
            }

            // Update status transaksi
            $transaction->update(['status' => 'cancelled']);

            return redirect()->back()->with('success', "Pesanan {$transaction->invoice_number} berhasil dibatalkan dan stok telah dikembalikan.");
        });
    }
}
