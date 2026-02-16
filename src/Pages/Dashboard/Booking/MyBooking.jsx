import React, { useState } from 'react';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import Swal from 'sweetalert2';
import { Link } from 'react-router';
import useAuth from '../../../Hooks/useAuth';

const MyBooking = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const [selectedBooking, setSelectedBooking] = useState(null);
    const [newDate, setNewDate] = useState("");
    const [squareFeet, setSquareFeet] = useState("");

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // ===== Fetch bookings for the logged-in user =====
    const { data: allBookings = [], refetch, isLoading } = useQuery({
        queryKey: ['my-booking', user?.email],
        enabled: !!user?.email,
        queryFn: async () => {
            const res = await axiosSecure.get('/landing-page-booking');
            return res.data || [];
        },
    });

    // ===== Filter bookings by current user's email =====
    const userBookings = allBookings.filter(
        booking => booking.customerEmail === user?.email
    );

    // ===== Sort by newest first =====
    const sortedBookings = [...userBookings].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    // ===== Pagination logic =====
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentBookings = sortedBookings.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(sortedBookings.length / itemsPerPage);

    // ===== Handle payment =====
    const handelPayment = async (service) => {
        if (!user?.email) {
            Swal.fire("Error", "User email not found", "error");
            return;
        }

        try {
            const res = await axiosSecure.post('/payment-checkout-session', {
                cost: service.finalCost,
                parcelId: service._id,
                customerEmail: user?.email,
                parcelName: service.serviceName,
                trackingId: service.trackingId || ""
            });

            if (res.data?.url) window.location.assign(res.data.url);
            else Swal.fire("Error", "Payment session failed", "error");
        } catch {
            Swal.fire("Error", "Payment failed", "error");
        }
    };

    // ===== Update booking =====
  

    if (isLoading) {
        return <p className="text-center mt-10">Loading your bookings...</p>;
    }

    return (
        <div className="px-2 sm:px-4 md:px-8 lg:px-12 py-6">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4">
                My Orders: {userBookings.length}
            </h2>

            <div className="overflow-x-auto">
                <table className="table table-zebra w-full text-sm sm:text-base md:text-lg">
                    <thead>
                        <tr>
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
                        {currentBookings.map((service, index) => (
                            <tr key={service._id}>
                                <th>{indexOfFirstItem + index + 1}</th>
                                <td>{service.transactionId || '-'}</td>
                                <td>{service.customerEmail || '-'}</td>
                                <td>৳ {service.amount ?? '-'}</td>
                                <td>{service.currency ? service.currency.toUpperCase() : '-'}</td>
                                <td>{service.paymentMethod?.join(', ') || '-'}</td>
                                <td>
                                    {service.paymentStatus === 'paid' ? (
                                        <span className='text-green-500 capitalize'>{service.paymentStatus}</span>
                                    ) : (
                                        <button
                                            onClick={() => handelPayment(service)}
                                            className='btn btn-xs sm:btn-sm btn-primary text-black'
                                        >
                                            Pay
                                        </button>
                                    )}
                                </td>
                                <td>{service.createdAt ? new Date(service.createdAt).toLocaleString() : '-'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex flex-wrap justify-center mt-4 gap-2">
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
                        className={`btn btn-sm ${currentPage === i + 1 ? "btn-primary text-black" : ""}`}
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

export default MyBooking;
