import React from 'react';
import useAuth from '../../../Hooks/useAuth';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';

const CompeleteBooking = () => {
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const { data: booking = [] } = useQuery({
        queryKey: ['booking', user?.email, 'completed'],
        queryFn: async () => {
            const res = await axiosSecure.get(
                `/booking/decorator?decoratorEmail=${user?.email}&workingStatus=completed`
            );
            return res.data;
        }
    });

    // Decorator payout (80%)
    const calculatePayout = book => book.finalCost * 0.8;

    // Our profit (20%)
    const calculateProfit = book => book.finalCost * 0.2;

    // Total earning (Decorator)
    const totalEarning = booking.reduce(
        (sum, book) => sum + calculateProfit(book),
        0
    );

    return (
        <div className="p-4 sm:p-6 md:p-8">
            <h2 className='text-2xl sm:text-3xl md:text-5xl font-bold mb-4'>
                Our Profit Booking Services: {booking.length}
            </h2>
            <h2 className='text-xl sm:text-2xl md:text-3xl mb-4'>
                Total Earning: {totalEarning}
            </h2>

            <div className="overflow-x-auto">
                <table className="table table-zebra w-full text-sm sm:text-base md:text-base">
                    <thead className="bg-base-200">
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Decorator Name</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Decorator Out (80%)</th>
                            <th>Our Profit (20%)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {booking.map((book, index) => (
                            <tr key={book._id} className="hover:bg-base-100">
                                <th>{index + 1}</th>
                                <td>{book.serviceName}</td>
                                <td>{book.deceretorName}</td>
                                <td>{book.category}</td>
                                <td>{book.finalCost}</td>
                                <td>{calculatePayout(book)}</td>
                                <td className="font-semibold text-green-600">
                                    {calculateProfit(book)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default CompeleteBooking;
