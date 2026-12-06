function SocialButtons({ onPress }) {
  return (
    <div className="flex justify-center gap-4">
      <button
        onClick={() => onPress('Google')}
        className="flex h-14 w-16 items-center justify-center rounded-2xl border-2 border-gray-200 bg-white shadow-sm transition-transform active:scale-95"
      >
        <svg width="22" height="22" viewBox="0 0 48 48">
          <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.6 33.1 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 2.9l5.7-5.7C33.9 6.8 29.2 5 24 5 12.4 5 3 14.4 3 26s9.4 21 21 21c10.5 0 19.5-7.8 20.8-18H43.6z" />
          <path fill="#FF3D00" d="M6.3 15.6l6.6 4.8C14.5 17 19 14 24 14c3 0 5.7 1.1 7.8 2.9l5.7-5.7C33.9 6.8 29.2 5 24 5c-7.7 0-14.4 4.1-18.1 10.2z" />
          <path fill="#4CAF50" d="M24 47c5.2 0 9.9-1.7 13.5-4.6l-6.3-5.1C29.4 38.9 26.8 40 24 40c-5.2 0-9.6-3.3-11.3-8H6.1C9.7 41.6 16.4 47 24 47z" />
          <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.9 2.5-2.5 4.6-4.5 6.1l6.3 5.1C40.5 35.8 44 31.2 44 26c0-1.4-.2-2.7-.4-4z" />
        </svg>
      </button>
      <button
        onClick={() => onPress('Apple')}
        className="flex h-14 w-16 items-center justify-center rounded-2xl border-2 border-gray-900 bg-black shadow-sm transition-transform active:scale-95"
      >
        <svg width="20" height="24" viewBox="0 0 814 1000" fill="white">
          <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-37.5-155.5-127.4C46.5 680 0 600.7 0 504.8 0 356.1 94.3 278 186.7 278c61.7 0 113.5 42.8 152.6 42.8 37.4 0 95.8-45.5 170.9-45.5 26.8 0 108.2 2.7 166 96.5zm-157.2-340.2c-26.2 0-86.5 17.6-129.9 65.7-37.5 41.4-68.1 103.8-68.1 168.5 0 7.3.6 14.6 1.9 20.4 4.5.6 10.4 1.3 16.4 1.3 23.6 0 78.1-16.4 118.3-64.8 32.7-39.1 67.4-100.8 67.4-167.1 0-6.5-.6-13-1.3-23.4z" />
        </svg>
      </button>
      <button
        onClick={() => onPress('Facebook')}
        className="flex h-14 w-16 items-center justify-center rounded-2xl border-2 border-blue-600 bg-blue-600 shadow-sm transition-transform active:scale-95"
      >
        <svg width="22" height="22" viewBox="0 0 48 48">
          <path fill="white" d="M30 25h-4v13h-5V25h-3v-5h3v-3c0-3.9 1.6-6 5.8-6H30v5h-2.5c-1.4 0-1.5.5-1.5 1.5V20H30l-.5 5z" />
        </svg>
      </button>
    </div>
  )
}

export default SocialButtons
