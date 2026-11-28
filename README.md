# Airbnb-style room booking

A Next.js and TypeScript capstone for browsing rental rooms and estimating the cost of a stay. The frontend uses Axios to request room, location, account, and reservation data from the CyberSoft course API.

## Walk through the app

1. The home page fetches rooms and locations together and matches them by location ID to build the listing cards.
2. Open a room to see its amenities, nightly price, and guest limit. Change the dates to see the nightly subtotal, cleaning fee, service fee, and total.
3. The reservation form prompts signed-out visitors to log in. For a signed-in user, it sends the room ID, dates, guest count, and user ID to the booking endpoint.

Booking history is still in progress. The **My Bookings** page currently greets the signed-in user.

## Run locally

Use Node.js 24 and npm. In the repository root, create `.env.local` with the API base URL and client token supplied for your CyberSoft course account.

```dotenv
NEXT_PUBLIC_API_URL=<course-api-base-url>
NEXT_PUBLIC_TOKEN_CYBERSOFT=<course-client-token>
```

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Listings and reservations depend on access to the course API.

## Code to review

- [Listings page](src/app/page.tsx) fetches the two datasets and joins them for display.
- [Booking form](src/app/components/BookingCard.tsx) handles dates, guest limits, price calculations, and submission feedback.
- [API client functions](src/app/lib/api.ts) define the TypeScript data shapes and requests.
