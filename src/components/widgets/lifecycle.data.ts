// Lifecycle stepper data: which callbacks run, per platform, per step.
// Facts are from research/part-a.md (A1–A8, F2–F4, I1–I9). Calls are code
// identifiers and stay LTR; `note_*` is prose in the page language.
// `verify` lists columns whose step is not confirmed by an official page yet.
export type Column = 'android' | 'uikit' | 'swiftui' | 'flutter';

export interface Step {
	title_en: string;
	title_ar: string;
	calls: Record<Column, string[]>;
	note_en: string;
	note_ar: string;
	verify?: Column[];
}

export interface Scenario {
	id: string;
	label_en: string;
	label_ar: string;
	steps: Step[];
}

export const columns: Record<Column, { en: string; ar: string }> = {
	android: { en: 'Android Activity', ar: 'Activity في Android' },
	uikit: { en: 'iOS UIKit', ar: 'UIKit في iOS' },
	swiftui: { en: 'iOS SwiftUI', ar: 'SwiftUI في iOS' },
	flutter: { en: 'Flutter State', ar: 'State في Flutter' },
};

export const scenarios: Scenario[] = [
	{
		id: 'cold-start',
		label_en: 'Cold start',
		label_ar: 'تشغيل بارد',
		steps: [
			{
				title_en: 'The process starts',
				title_ar: 'العملية تبدأ',
				calls: {
					android: ['fork from Zygote', 'ContentProvider.onCreate()', 'Application.onCreate()'],
					uikit: ['main()', 'UIApplicationMain', 'application(_:didFinishLaunchingWithOptions:)'],
					swiftui: ['@main App', 'App.init()', 'App.body'],
					flutter: ['native entry (FlutterActivity / AppDelegate)', 'FlutterEngine starts', 'main() → runApp()'],
				},
				note_en: 'Android builds the process from Zygote and creates your Application (content providers first). iOS runs main(), which calls UIApplicationMain. In Flutter, the native side runs first; Dart main() runs only once the engine is up.',
				note_ar: 'Android يبني العملية من Zygote وينشئ الـ Application (بعد الـ content providers). iOS يشغّل main() التي تستدعي UIApplicationMain. وفي Flutter يعمل الجانب الأصلي أولًا، ولا تعمل main() في Dart إلا بعد أن يجهز المحرك.',
			},
			{
				title_en: 'The first screen is created',
				title_ar: 'إنشاء الشاشة الأولى',
				calls: {
					android: ['Activity.onCreate(savedInstanceState = null)', 'setContent { … }'],
					uikit: ['scene(_:willConnectTo:options:)', 'viewDidLoad()'],
					swiftui: ['WindowGroup { RootView() }', 'RootView.body'],
					flutter: ['createState()', 'initState()', 'didChangeDependencies()', 'build()'],
				},
				note_en: 'This is where you build your UI tree. The system splash screen (Android) or launch screen (iOS) is still showing.',
				note_ar: 'هنا تبني شجرة الواجهة. شاشة البداية من النظام (Android) أو شاشة الإطلاق (iOS) ما زالت ظاهرة.',
			},
			{
				title_en: 'The screen becomes visible',
				title_ar: 'الشاشة تصبح مرئية',
				calls: {
					android: ['onStart()'],
					uikit: ['viewWillAppear(_:)', 'viewIsAppearing(_:)'],
					swiftui: ['.onAppear', '.task { }'],
					flutter: ['first frame rasterized'],
				},
				note_en: 'The first frame replaces the splash or launch screen. On Android this moment is "Time to initial display" (TTID).',
				note_ar: 'أول إطار يحلّ محلّ شاشة البداية أو الإطلاق. في Android تُسمّى هذه اللحظة "Time to initial display" (TTID).',
			},
			{
				title_en: 'The screen is interactive',
				title_ar: 'الشاشة جاهزة للتفاعل',
				calls: {
					android: ['onResume()'],
					uikit: ['viewDidAppear(_:)', 'sceneDidBecomeActive(_:)'],
					swiftui: ['scenePhase == .active'],
					flutter: ['AppLifecycleState.resumed'],
				},
				note_en: 'Now touches reach your code. Flutter reports the native state to Dart as AppLifecycleState.',
				note_ar: 'الآن تصل اللمسات إلى كودك. Flutter ينقل الحالة الأصلية إلى Dart على شكل AppLifecycleState.',
				verify: ['uikit'],
			},
		],
	},
	{
		id: 'background',
		label_en: 'Home, then back',
		label_ar: 'الرئيسية ثم العودة',
		steps: [
			{
				title_en: 'The user swipes home',
				title_ar: 'المستخدم يذهب إلى الشاشة الرئيسية',
				calls: {
					android: ['onPause()', 'onStop()', 'onSaveInstanceState()'],
					uikit: ['sceneWillResignActive(_:)', 'sceneDidEnterBackground(_:)'],
					swiftui: ['scenePhase == .inactive', 'scenePhase == .background'],
					flutter: ['inactive', 'hidden', 'paused'],
				},
				note_en: 'For apps targeting API 28+, onSaveInstanceState runs after onStop. UIKit view controllers get no appearance callbacks here: going to the background is a scene event.',
				note_ar: 'في التطبيقات التي تستهدف API 28 وما بعده يعمل onSaveInstanceState بعد onStop. والـ view controllers في UIKit لا تتلقّى استدعاءات الظهور هنا، فالذهاب إلى الخلفية حدث على مستوى الـ scene.',
			},
			{
				title_en: 'The user comes back',
				title_ar: 'المستخدم يعود',
				calls: {
					android: ['onRestart()', 'onStart()', 'onResume()'],
					uikit: ['sceneWillEnterForeground(_:)', 'sceneDidBecomeActive(_:)'],
					swiftui: ['scenePhase == .inactive', 'scenePhase == .active'],
					flutter: ['hidden', 'inactive', 'resumed'],
				},
				note_en: 'This is a hot start on Android: the activity is still in memory, so onCreate does not run.',
				note_ar: 'هذا تشغيل ساخن في Android: الـ Activity ما زالت في الذاكرة، فلا يعمل onCreate.',
			},
		],
	},
	{
		id: 'rotation',
		label_en: 'Rotate the device',
		label_ar: 'تدوير الجهاز',
		steps: [
			{
				title_en: 'The configuration changes',
				title_ar: 'الإعدادات تتغيّر',
				calls: {
					android: ['onPause()', 'onStop()', 'onSaveInstanceState()', 'onDestroy()'],
					uikit: ['viewWillTransition(to:with:)'],
					swiftui: ['body (new size)'],
					flutter: ['build() (new MediaQuery)'],
				},
				note_en: 'By default Android destroys the Activity and creates a new one. iOS and Flutter keep the same objects and only lay out again. This is why a ViewModel exists on Android.',
				note_ar: 'افتراضيًا يهدم Android الـ Activity وينشئ واحدة جديدة. أما iOS وFlutter فيحتفظان بالكائنات نفسها ويعيدان التخطيط فقط. ولهذا السبب وُجد الـ ViewModel في Android.',
			},
			{
				title_en: 'The new screen appears',
				title_ar: 'الشاشة الجديدة تظهر',
				calls: {
					android: ['onCreate(savedInstanceState ≠ null)', 'onStart()', 'onResume()'],
					uikit: [],
					swiftui: [],
					flutter: [],
				},
				note_en: 'The new Activity gets the saved Bundle. Anything you kept only in a field of the old Activity is gone.',
				note_ar: 'الـ Activity الجديدة تستلم الـ Bundle المحفوظ. وكل ما حفظته في حقل داخل الـ Activity القديمة فقط قد ضاع.',
			},
		],
	},
	{
		id: 'process-death',
		label_en: 'Killed in the background',
		label_ar: 'قُتلت في الخلفية',
		steps: [
			{
				title_en: 'The system reclaims memory',
				title_ar: 'النظام يسترد الذاكرة',
				calls: { android: [], uikit: [], swiftui: [], flutter: [] },
				note_en: 'No callback runs at the moment of death: onDestroy is not guaranteed on Android, and iOS can disconnect a background or suspended scene at any time. Save what matters earlier (onStop, scene background).',
				note_ar: 'لا يعمل أي استدعاء لحظة القتل: onDestroy غير مضمون في Android، وiOS يستطيع فصل scene في الخلفية أو معلّقة في أي وقت. احفظ المهم قبل ذلك (في onStop أو عند دخول الخلفية).',
			},
			{
				title_en: 'The user returns',
				title_ar: 'المستخدم يعود',
				calls: {
					android: ['new process', 'Application.onCreate()', 'onCreate(savedInstanceState ≠ null)'],
					uikit: ['full launch again', 'state restoration (if adopted)'],
					swiftui: ['full launch again', '@SceneStorage restored'],
					flutter: ['main() again', 'RestorationMixin restores (if used)'],
				},
				note_en: 'On Android this is a warm start from the saved Bundle; an in-memory ViewModel did not survive. Without restoration code the user lands on the first screen.',
				note_ar: 'في Android هذا تشغيل دافئ من الـ Bundle المحفوظ، والـ ViewModel الذي كان في الذاكرة لم ينجُ. وبدون كود الاستعادة يجد المستخدم نفسه في الشاشة الأولى.',
				verify: ['uikit', 'swiftui'],
			},
		],
	},
];
