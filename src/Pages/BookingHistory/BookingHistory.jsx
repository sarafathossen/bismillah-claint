import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../../Hooks/useAxiosSecure';

const BookingHistory = () => {
    const axiosSecure = useAxiosSecure();

    // ===== Filters =====
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [status, setStatus] = useState('');

    // ===== Pagination =====
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // ===== Fetch bookings =====
    const { data: bookings = [], isLoading } = useQuery({
        queryKey: ['all-bookings'],
        queryFn: async () => {
            const res = await axiosSecure.get('/landing-page-booking');
            return res.data || [];
        }
    });

    // ===== Date parser =====
    const parseDate = (dateStr) => {
        if (!dateStr) return null;
        const [day, month, year] = dateStr.split('-');
        return new Date(`${year}-${month}-${day}`);
    };

    // ===== Filter by date & status =====
    // ===== Filter by date & status =====
    const filteredBookings = bookings
        .filter(book => {
            let isValid = true;

            if (fromDate && toDate && book.createdAt) {
                const bookDate = new Date(book.createdAt);
                const from = new Date(fromDate);
                const to = new Date(toDate);

                if (bookDate < from || bookDate > to) {
                    isValid = false;
                }
            }

            if (status && book.workingStatus !== status) {
                isValid = false;
            }

            return isValid;
        })
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); // 🔹 newest first


    // ===== Pagination =====
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentBookings = filteredBookings.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);

    if (isLoading) {
        return <p className="text-center mt-10">Loading booking history...</p>;
    }

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-5">
                Order History ({filteredBookings.length})
            </h2>

            {/* Filters */}
            

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="table table-zebra w-full text-sm sm:text-base md:text-base">
                    <thead>
                        <tr className="bg-base-200">
                            <th>#</th>
                            <th>Transaction ID</th>
                            <th>Email</th>
                            <th>Amount</th>
                            <th>Currency</th>
                            <th>Payment Method</th>
                            <th>Payment Status</th>
                            <th>Created At</th>
                        </tr>
                    </thead>

                    <tbody>
                        {currentBookings.map((book, index) => (
                            <tr key={book._id} className="hover:bg-base-100">
                                <th>{indexOfFirstItem + index + 1}</th>
                                <td>{book.transactionId || '-'}</td>
                                <td>{book.customerEmail || '-'}</td>
                                <td>৳ {book.amount ?? '-'}</td>
                                <td>{book.currency ? book.currency.toUpperCase() : '-'}</td>
                                <td>{book.paymentMethod?.join(', ') || '-'}</td>
                                <td>
                                    {book.paymentStatus === 'paid' ? (
                                        <span className="badge badge-success capitalize">{book.paymentStatus}</span>
                                    ) : (
                                        <span className="badge badge-error capitalize">{book.paymentStatus || 'pending'}</span>
                                    )}
                                </td>
                                <td>{book.createdAt ? new Date(book.createdAt).toLocaleString() : '-'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-wrap justify-center gap-2 mt-6">
                <button
                    className="btn btn-sm"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(p => p - 1)}
                >
                    Prev
                </button>

                {[...Array(totalPages)].map((_, i) => (
                    <button
                        key={i}
                        className={`btn btn-sm ${currentPage === i + 1 ? 'btn-primary text-black' : ''}`}
                        onClick={() => setCurrentPage(i + 1)}
                    >
                        {i + 1}
                    </button>
                ))}

                <button
                    className="btn btn-sm"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(p => p + 1)}
                >
                    Next
                </button>
            </div>
        </div>
    );
};

export default BookingHistory;
