import React from "react";
import { formatCurrency } from "@/Utils/format";

const Receipt = ({
    items = [],
    subtotal = 0,
    taxPercentage = 11,
    taxAmount = 0,
    total = 0,
    amountPaid = 0,
    changeAmount = 0,
    selectedLevel = null,
}) => {
    return (
        <div id="thermal-receipt" className="receipt-wrapper">
            <style
                dangerouslySetInnerHTML={{
                    __html: `
                @media screen {
                    .receipt-wrapper { display: none; }
                }
                @media print {
                    /* Sembunyikan SEMUA elemen di body */
                    body * {
                        visibility: hidden;
                    }
                    /* Tampilkan kembali hanya struk dan anak-anaknya */
                    #thermal-receipt, #thermal-receipt * {
                        visibility: visible;
                    }
                    /* Posisikan struk di pojok kiri atas kertas */
                    #thermal-receipt {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 58mm;
                        display: block !important;
                    }
                    @page { 
                        size: 58mm auto;
                        margin: 0; 
                    }
                    body { 
                        margin: 0; 
                        padding: 0;
                        width: 58mm;
                        font-family: 'Courier New', Courier, monospace;
                        font-size: 10px;
                        color: #000;
                        background: white;
                    }
                    .text-center { text-align: center; }
                    .text-right { text-align: right; }
                    .font-bold { font-weight: bold; }
                    .dashed-line { border-bottom: 1px dashed #000; margin: 4px 0; }
                    .item-row { display: flex; justify-content: space-between; margin-bottom: 2px; }
                    .header-title { font-size: 14px; font-weight: bold; margin-bottom: 2px; }
                    .footer { margin-top: 10px; font-size: 8px; }
                }
            `,
                }}
            />

            <div className="text-center">
                <div className="header-title">Point of Sale</div>
                <div>Jl. Raya Solo Jogja No 128</div>
            </div>

            <div className="dashed-line"></div>

            <div className="item-row">
                <span>Tgl: {new Date().toLocaleDateString("id-ID")}</span>
                <span>
                    {new Date().toLocaleTimeString("id-ID", {
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </span>
            </div>
            <div>Kasir: Admin</div>

            <div className="dashed-line"></div>

            {items.map((item, index) => (
                <div key={index} style={{ marginBottom: "4px" }}>
                    <div className="item-row">
                        <span className="font-bold">{item.name}</span>
                        <span>
                            {formatCurrency(item.qty * item.price, false)}
                        </span>
                    </div>
                    <div className="item-row" style={{ fontSize: "9px" }}>
                        <span>
                            {item.qty} x {formatCurrency(item.price, false)}
                        </span>
                    </div>
                </div>
            ))}

            <div className="dashed-line"></div>

            <div className="item-row">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal, false)}</span>
            </div>
            <div className="item-row">
                <span>PPN ({taxPercentage}%)</span>
                <span>{formatCurrency(taxAmount, false)}</span>
            </div>

            <div className="dashed-line"></div>

            <div className="item-row font-bold">
                <span>TOTAL</span>
                <span>{formatCurrency(total)}</span>
            </div>
            <div className="item-row">
                <span>Bayar</span>
                <span>{formatCurrency(amountPaid)}</span>
            </div>
            <div className="item-row">
                <span>Kembali</span>
                <span>{formatCurrency(changeAmount)}</span>
            </div>

            <div className="dashed-line"></div>

            <div className="text-center footer">
                TERIMA KASIH
                <br />
                Semua Barang Yang Sudah Diterima Tidak Dapat Dikembalikan!
                <br />
            </div>
        </div>
    );
};

export default Receipt;
