export default function ThankYou() {
    return(
        <main className="flex flex-col items-center bg-gray-100 justify-center min-h-screen text-white text-center">
            <h2 className="text-4xl font-bold text-blue-600">🎉Thank You</h2>
            <p className="text-2xl font-normal text-blue-600">"Your message has been sent successfully"</p>

            <a href="/" className="mt-6 inline-block px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">Back to home</a>

        </main>
    )
}