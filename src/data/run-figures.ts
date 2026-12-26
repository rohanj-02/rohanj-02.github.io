// What the Groundwork figures show. The runner is drawn from the pose tracking of a running
// coach's two demo clips, saved in the groundwork repo (demo/public/clips/yt-*); the looping
// clip is Rohan's own 7.5 mph run (demo/public/clips/personal-high-speed, from 8.2 s).

/** How far the ankle is ahead of the hip at the landing drawn, in % of leg length. */
export const REACH = { good: 21, over: 38 };

/**
 * One stride per clip, starting at a right-foot landing. Each pose is the hip's height, then x, y
 * from the hip for the shoulder, nose, elbow, wrist, then knee, ankle, heel and toe of the near
 * leg and of the far leg, in % of leg length.
 */
export const POSES = {
	good: [
		[
			2, 3, -64, 25, -83, -35, -46, -9, -26, 16, 53, 22, 105, 17, 115, 44, 110,
			-15, 48, -65, 59, -74, 55, -77, 80,
		],
		[
			12, 0, -66, 23, -86, -30, -40, -3, -24, 12, 51, 7, 101, 0, 109, 29, 110,
			-2, 48, -57, 41, -61, 35, -79, 54,
		],
		[
			19, 4, -65, 25, -87, -17, -32, 16, -23, 10, 48, -8, 92, -16, 100, 11, 102,
			8, 44, -36, 34, -42, 27, -58, 46,
		],
		[
			17, 6, -65, 27, -87, -6, -30, 25, -30, -5, 49, -27, 92, -35, 98, -10, 104,
			27, 37, -15, 41, -22, 37, -29, 58,
		],
		[
			10, 5, -68, 29, -87, 2, -29, 31, -37, -19, 49, -42, 90, -51, 94, -30, 109,
			34, 33, -4, 60, -16, 62, -1, 80,
		],
		[
			3, 4, -65, 29, -85, 2, -28, 31, -38, -25, 49, -56, 86, -66, 88, -52, 112,
			33, 36, 10, 78, 1, 83, 24, 99,
		],
		[
			2, 4, -67, 29, -86, 1, -28, 29, -38, -22, 49, -65, 75, -75, 75, -67, 100,
			27, 42, 22, 90, 15, 98, 40, 103,
		],
		[
			6, 2, -67, 27, -87, -4, -29, 26, -35, -18, 50, -68, 62, -77, 58, -79, 85,
			19, 45, 20, 96, 14, 105, 40, 104,
		],
		[
			14, 2, -65, 24, -87, -11, -30, 21, -30, -5, 51, -57, 47, -64, 42, -71, 66,
			14, 46, 4, 93, -2, 103, 23, 103,
		],
		[
			17, 7, -63, 28, -86, -14, -31, 19, -23, 13, 48, -36, 44, -44, 38, -49, 62,
			5, 49, -11, 91, -17, 99, 6, 101,
		],
		[
			13, 8, -63, 30, -85, -21, -37, 8, -24, 28, 42, -21, 55, -30, 54, -23, 76,
			-6, 48, -28, 90, -37, 96, -13, 102,
		],
		[
			5, 6, -63, 27, -84, -29, -42, -2, -25, 30, 42, -7, 74, -21, 78, 3, 98,
			-17, 47, -45, 89, -54, 94, -37, 110,
		],
		[
			0, 5, -63, 27, -83, -32, -43, -5, -27, 29, 47, 12, 91, 4, 98, 28, 110,
			-22, 47, -54, 82, -64, 83, -53, 105,
		],
		[
			2, 3, -65, 25, -85, -34, -45, -6, -29, 20, 50, 22, 101, 17, 111, 44, 109,
			-19, 47, -63, 67, -73, 65, -68, 90,
		],
	],
	over: [
		[
			2, 3, -66, 26, -85, -30, -46, -2, -25, 26, 48, 38, 97, 36, 108, 60, 98,
			-12, 46, -50, 78, -61, 80, -41, 99,
		],
		[
			1, 4, -65, 26, -84, -29, -44, -1, -23, 21, 49, 27, 100, 22, 110, 51, 106,
			-3, 48, -47, 72, -59, 73, -45, 96,
		],
		[
			6, 4, -67, 27, -86, -23, -42, 4, -22, 19, 48, 15, 97, 7, 106, 37, 106, 8,
			45, -37, 65, -48, 65, -37, 87,
		],
		[
			5, 5, -66, 28, -84, -14, -35, 14, -15, 16, 48, -2, 96, -10, 104, 19, 106,
			16, 44, -21, 71, -32, 72, -15, 90,
		],
		[
			7, 7, -66, 30, -85, -5, -32, 24, -17, 5, 51, -17, 95, -25, 102, 3, 105,
			27, 37, 0, 75, -7, 80, 11, 92,
		],
		[
			3, 8, -66, 32, -83, 5, -29, 32, -20, -4, 54, -31, 95, -40, 101, -13, 109,
			33, 37, 24, 88, 18, 98, 44, 95,
		],
		[
			2, 7, -68, 30, -84, 6, -32, 32, -29, -13, 53, -46, 89, -56, 93, -34, 109,
			26, 41, 39, 89, 38, 101, 60, 88,
		],
		[
			0, 5, -68, 28, -83, 5, -32, 30, -31, -12, 54, -54, 85, -64, 84, -49, 109,
			22, 45, 39, 91, 38, 104, 61, 91,
		],
		[
			1, 4, -67, 28, -83, 1, -31, 29, -28, 0, 55, -47, 77, -57, 74, -49, 102,
			21, 47, 26, 94, 23, 105, 47, 98,
		],
		[
			4, 6, -65, 28, -83, -4, -30, 26, -22, 13, 52, -33, 74, -45, 73, -31, 100,
			17, 47, 14, 93, 7, 102, 34, 100,
		],
		[
			5, 7, -62, 28, -81, -7, -30, 21, -14, 22, 48, -14, 84, -25, 84, -2, 101,
			12, 45, -3, 90, -9, 98, 19, 101,
		],
		[
			6, 7, -64, 30, -83, -11, -33, 16, -12, 29, 42, 8, 89, 0, 97, 27, 104, 8,
			46, -14, 89, -22, 97, 1, 102,
		],
		[
			6, 5, -67, 29, -85, -20, -38, 8, -16, 32, 39, 30, 92, 23, 102, 53, 102,
			-4, 46, -29, 86, -39, 94, -13, 98,
		],
		[
			3, 4, -67, 27, -86, -27, -43, -1, -19, 27, 43, 42, 94, 39, 105, 64, 100,
			-12, 46, -44, 83, -54, 88, -31, 101,
		],
	],
};

export const home = {
	title:
		'Two landings by the same runner, lined up at the hip. With the foot 21% of leg length ahead, it says not detected. At 38%, it says likely overstriding.',
	unit: 'of leg length ahead',
	verdicts: ['not detected', 'likely overstriding'],
};

export const spot = {
	question: 'Same runner, same speed. Which one is overstriding?',
	picks: ['Left runner', 'Right runner'],
	right: 'Yes, the left one.',
	wrong: "No, it's the left one.",
	/** Shown without script, when nobody can pick. */
	answer: 'The left one.',
	finding:
		'The foot lands 38% of leg length ahead of the hip, vs. 21% on the right.',
	caption: "Drawn from tracking a running coach's 7.5 mph demo.",
};

export const stride = {
	names: ['Good form', 'Overstriding'],
	landing: 'ahead of the hip at landing',
	ahead: 'ahead of the hip',
	behind: 'behind the hip',
	slider: 'Stride position',
	caption:
		'Drag the slider to move both runners through one stride. Percentages are relative to leg length.',
};

export const loop = {
	src: '/images/Groundwork/tracked-stride.mp4',
	poster: '/images/Groundwork/tracked-stride.jpg',
	caption:
		'My 7.5 mph clip at half speed. It pauses at each landing to show how far the ankle is ahead of the hip as a percentage of leg length. The app calls this clip “possible” overstriding.',
	alt: 'Side view of a runner on a treadmill with the tracked skeleton drawn on top. At each landing, a line drops from the hip and an arrow shows how far ahead the ankle is.',
};
