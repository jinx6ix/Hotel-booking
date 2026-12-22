import { NextResponse } from 'next/server';

export async function POST(request: Request) {
try {
const body = await request.json();
const { hotelName, hotelEmail, bookingForm, userEmail } = body;

const apiKey = process.env.RESEND_API_KEY;
const from = process.env.RESEND_FROM || 'Bookings <info@jaetravel.co.ke>';

if (!apiKey) {
return NextResponse.json(
{ success: false, message: 'Email service not configured' },
{ status: 500 }
);
}

const emailSubject = `New Booking Request for ${hotelName}`;
const emailBody = `
<h1>New Booking Request</h1>
<p><strong>Hotel:</strong> ${hotelName}</p>
<p><strong>Check-in:</strong> ${bookingForm.checkIn}</p>
<p><strong>Check-out:</strong> ${bookingForm.checkOut}</p>
<p><strong>Adults:</strong> ${bookingForm.adults}</p>
<p><strong>Children:</strong> ${bookingForm.children}</p>
<p><strong>Room Type:</strong> ${bookingForm.roomType}</p>
<p><strong>Customer Email:</strong> ${userEmail}</p>
`;

const send = (to: string, subject: string, html: string) =>
fetch('https://api.resend.com/emails', {
method: 'POST',
headers: {
Authorization: `Bearer ${apiKey}`,
'Content-Type': 'application/json',
},
body: JSON.stringify({ from, to: [to], subject, html }),
});

// Notify the hotel
await send(hotelEmail, emailSubject, emailBody);

// Confirmation to the customer
await send(
userEmail,
`Booking Request Received - ${hotelName}`,
`<h1>Thank you for booking with ${hotelName}</h1><p>We have received your booking request for check-in ${bookingForm.checkIn} and check-out ${bookingForm.checkOut}.</p>`
);

 return NextResponse.json({ success: true, message: 'Booking request sent successfully' });
 } catch (error) {
 console.error('Booking email failed:', error);
 return NextResponse.json({ success: false, message: 'Failed to send booking request' }, { status: 500 });
 }
}
