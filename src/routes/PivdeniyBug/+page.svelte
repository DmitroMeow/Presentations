<script lang="ts">
	import { onMount } from 'svelte';

	// Explicitly point to node_modules to bypass package.json export conditions
	import '$lib/assets/reveal.css';
	import '$lib/assets/white.css';
	import RevealNotes from 'reveal.js/plugin/notes';
	onMount(async () => {
		const Reveal = (await import('reveal.js')).default;
		const deck = new Reveal({
			hash: true,
			transition: 'slide',
			backgroundTransition: 'slide',
			controlsLayout: 'bottom-right',
			progress: false,
			width: 1280,
			height: 720
		});
		deck.initialize({
			plugins: [RevealNotes]
		});
	});
</script>

<div class="reveal">
	<div class="slides">
		<section data-background-image="/Media/PivdeniyBug/cute-bunny.gif">
			<div class="main">
				<h1>Південний Буг</h1>
				<p>Найбільша річка України, басейн якої повністю розташований у межах нашої держави</p>
				<p class="spoiler">* від Курочки Дмитра</p>
			</div>
		</section>
		<section>
			<section data-background-image="/Media/PivdeniyBug/slide2.jpg">
				<div class="main">
					<h3>Загальна характеристика та походження назви</h3>
					<ul>
						<li class="fragment fade-up">
							Довжина:<span class="fragment">&nbsp;806 км</span><span class="fragment"
								>&nbsp;(3-тя за довжиною в Україні).</span
							>
						</li>
						<li class="fragment fade-up">
							Площа басейну:<span class="fragment">&nbsp;63 700 км².</span>
						</li>
						<li class="fragment fade-up">
							Витік:<span class="fragment"
								>&nbsp;Болота на Подільській височині біля с. Холодець.</span
							>
						</li>
						<li class="fragment fade-up">
							Гирло:<span class="fragment">&nbsp;Бузький лиман Чорного моря.</span>
						</li>
					</ul>
				</div>
				<aside class="notes">
					Загальна характеристика та походження назви🔴 Довжина:🔴 806 км🔴 (3-тя за довжиною в
					Україні після Дніпра та Дністра).🔴 Площа басейну:🔴 63 700 км².🔴 Витік:🔴 Болота на
					Подільській височині біля с. Холодець (Хмельницька обл., висота 321 м).🔴 Гирло:🔴 Бузький
					лиман Чорного моря (межа проходить по Варварівському мосту в Миколаєві).
				</aside>
			</section>
			<section data-background-image="/Media/PivdeniyBug/slide22.jpg">
				<div class="main">
					<h3>Історичні Назви:</h3>
					<ul>
						<li class="fragment fade-up">
							<p>Гіпаніс<span class="fragment">&nbsp;— у давніх греків.</span></p>
						</li>
						<li class="fragment fade-up">
							<p>
								Ак-Су («біла вода»)<span class="fragment">&nbsp;— у кримських татар і турків.</span>
							</p>
						</li>
						<li class="fragment fade-up">
							<p>
								Бог<span class="fragment"> &nbsp;— давньослов’янська назва</span><span
									class="fragment"
									>&nbsp;(«багата», або від слова «бгати» — згинати, покручена).</span
								>
							</p>
						</li>
						<li class="fragment fade-up">
							<p>
								Сучасна назва з’явилася на початку XX ст.<span class="fragment"
									>, коли геолог В. Ласкарєв на карті розділив Західний і Південний Буг.</span
								>
							</p>
						</li>
					</ul>
				</div>
				<aside class="notes">
					Історичні назви:🔴 Гіпаніс🔴 — у давніх греків. Ак-Су («біла вода»)🔴 — у кримських татар
					і турків.🔴 Бог🔴 — давньослов’янська назва🔴 («багата», або від слова «бгати» — згинати,
					покручена).🔴 Сучасна назва з’явилася на початку XX ст.,🔴 коли геолог В. Ласкарєв на
					карті розділив Західний і Південний Буг.
				</aside>
			</section>
			<section data-background-image="/Media/PivdeniyBug/slide23.png">
				<div class="main">
					<h3>Основні притоки Південного Бугу</h3>
					<ul>
						<li class="fragment fade-up">
							Праві притоки:&nbsp;<span class="fragment">Плоска</span><span class="fragment"
								>, Вовк</span
							><span class="fragment">, Згар</span><span class="fragment">, Рів</span><span
								class="fragment">, Саврань</span
							><span class="fragment">, Кодима</span><span class="fragment">, та Чичиклія</span>
						</li>
						<li class="fragment fade-up">
							Ліві притоки:&nbsp;<span class="fragment">Бужок</span><span class="fragment"
								>, Соб</span
							><span class="fragment">, Синиця</span><span class="fragment">, Синюха</span>
							<span class="fragment">
								(найбільша притока, утворена злиттям Великої Висі та Гірського й Гнилого Тікичів)
							</span> <span class="fragment">, Мертвовод</span><span class="fragment"
								>, Гнилий Яланець</span
							><span class="fragment">, та Інгул.</span>
						</li>
					</ul>
				</div>
				<aside class="notes">
					Основні притоки Південного Бугу🔴 Праві притоки:🔴 Плоска,🔴 Вовк,🔴 Згар,🔴 Рів,🔴
					Саврань,🔴 Кодима,🔴 Чичиклія.🔴 Ліві притоки:🔴 Бужок,🔴 Соб,🔴 Синиця,🔴 Синюха🔴
					(найбільша притока, утворена злиттям Великої Висі та Гірського й Гнилого Тікичів),🔴
					Мертвовод,🔴 Гнилий Яланець,🔴 Інгул.
				</aside>
			</section>
		</section>
		<section>
			<section data-background-image="/Media/PivdeniyBug/slide3.jpg">
				<div class="main">
					<h3>Режим та живлення Річки</h3>
					<ul>
						<li class="fragment fade-up">
							Тип живлення:<span class="fragment">&nbsp;Мішані</span><span class="fragment"
								>, Переважає снігове (50-60% річного стоку)</span
							><span class="fragment">, решта - дощове та підземне</span><span class="fragment">
								&nbsp;(води кристалічних порід).</span
							>
						</li>
						<li class="fragment fade-up">
							Льодовий режим:<span class="fragment">&nbsp;Замерзає у грудні</span><span
								class="fragment">, скресає у березні</span
							><span class="fragment">. Льодостав нестійкий через часті зимові відлиги.</span>
						</li>
						<li class="fragment fade-up">
							Середньорічний стік:<span class="fragment">&nbsp;108 м³/с.</span>
						</li>
					</ul>
				</div>
				<aside class="notes">
					Режим та живлення річки🔴 Тип живлення:🔴 Мішані,🔴 Переважає снігове (50–60% річного
					стоку),🔴 решта — дощове та підземне🔴 (води кристалічних порід).🔴 Льодовий режим:🔴
					Замерзає у грудні,🔴 скресає в березні.🔴 Льодостав нестійкий через часті зимові
					відлиги.🔴 Середньорічний стік:🔴 108 м³/с.
				</aside>
			</section>
			<section data-background-image="/Media/PivdeniyBug/slide32.jpg">
				<div class="main">
					<h3>Водний режим:</h3>
					<ul>
						<li class="fragment fade-up">
							Весна (березень-квітень):<span class="fragment"
								>&nbsp;чітко вираженаповінь через танення снігів</span
							>
						</li>
						<li class="fragment fade-up">
							Літо-осінь:<span class="fragment">&nbsp;низька межень</span><span class="fragment"
								>, яка іноді переривається літніми дощовими паводками.</span
							>
						</li>
						<li class="fragment fade-up">
							Зима:<span class="fragment">&nbsp;зимова межень.</span>
						</li>
					</ul>
				</div>
				<aside class="notes">
					Водний режим:🔴 Весна (березень – квітень):🔴 чітко виражена повінь через танення
					снігів.🔴 Літо – осінь:🔴 низька межень,🔴 яка іноді переривається літніми дощовими
					паводками.🔴 Зима:🔴 зимова межень.
				</aside>
			</section>
		</section>
		<section>
			<section data-background-image="/Media/PivdeniyBug/slide4.jpg">
				<div class="main">
					<h3>Територія, рельєф та міста на берегах</h3>
					<ul>
						<li class="fragment fade-up">
							Природні зони:<span class="fragment">&nbsp;Лісостеп і степ</span>
						</li>
						<li class="fragment fade-up">
							Області (5):<span class="fragment">&nbsp;Хмельницька</span><span class="fragment"
								>, Вінницька</span
							><span class="fragment">, Кіровоградська</span><span class="fragment">, Одеська</span
							><span class="fragment">, Миколаївська.</span>
						</li>
						<li class="fragment fade-up">
							Найбільші міста:<span class="fragment">&nbsp;Хмельницький</span><span class="fragment"
								>, Хмільник</span
							><span class="fragment">, Вінниця</span><span class="fragment">, Ладижин</span><span
								class="fragment">, Гайворон</span
							><span class="fragment">, Первомайськ</span><span class="fragment"
								>, Южноукраїнськ</span
							><span class="fragment">, Вознесенськ</span><span class="fragment">, Нова Одеса</span
							><span class="fragment">, Миколаїв.</span>
						</li>
					</ul>
				</div>
				<aside class="notes">
					Територія, рельєф та міста на берегах🔴 Природні зони:🔴 Лісостеп і степ.🔴 Області (5):🔴
					Хмельницька,🔴 Вінницька,🔴 Кіровоградська,🔴 Одеська,🔴 Миколаївська.🔴 Найбільші
					міста:🔴 Хмельницький,🔴 Хмільник,🔴 Вінниця,🔴 Ладижин,🔴 Гайворон,🔴 Первомайськ,🔴
					Южноукраїнськ,🔴 Вознесенськ,🔴 Нова Одеса,🔴 Миколаїв.🔴
				</aside>
			</section>
			<section data-background-image="/Media/PivdeniyBug/slide42.gif">
				<div class="main">
					<h3>Рельєф та геологія:</h3>
					<ul>
						<li class="fragment fade-up">
							Верхів'я:<span class="fragment">&nbsp;Волино-Подільська височина</span><span
								class="fragment">&nbsp;(повільна течія, заболочена долина)</span
							>
						</li>
						<li class="fragment fade-up">
							Середня течія:<span class="fragment">&nbsp;Придніпровська височина</span><span
								class="fragment">&nbsp;та вихід Українського кристалічного щита</span
							><span class="fragment">&nbsp;(гранітні скелі, перекати, пороги).</span>
						</li>
						<li class="fragment fade-up">
							Пониззя:<span class="fragment">&nbsp;Причорноморська низовина</span><span
								class="fragment">&nbsp;(широка долина, повільна течія).</span
							>
						</li>
					</ul>
				</div>
				<aside class="notes">
					Рельєф та геологія:🔴 Верхів’я:🔴 Волино-Подільська височина🔴 (повільна течія, заболочена
					долина).🔴 Середня течія:🔴 Придніпровська височина🔴 та вихід Українського кристалічного
					щита🔴 (гранітні скелі, перекати, пороги).🔴 Пониззя:🔴 Причорноморська низовина🔴 (широка
					долина, повільна течія).🔴
				</aside>
			</section>
		</section>
		<section>
			<section data-background-image="/Media/PivdeniyBug/slide5.gif">
				<div class="main">
					<h3>Південний Буг</h3>
					<p>Унікальні каньйони<span class="fragment">&nbsp;(з картинками)</span></p>
				</div>
				<aside class="notes">Унікальні каньйони Південного Бугу🔴 з картинками</aside>
			</section>
			<section data-background-image="/Media/PivdeniyBug/slide52.jpg">
				<div class="main">
					<h3>Гранітно-степове Побужжя («Бузький Гард»):</h3>

					<p class="fragment fade-up">
						Ділянка на Миколаївщині<span class="fragment"
							>, де річка прорізає давні докембрійські граніти віком до 2 млрд років</span
						><span class="fragment">. Висота скелястих берегів сягає 40–50 метрів.</span>
					</p>
				</div>
				<aside class="notes">
					Гранітно-степове Побужжя («Бузький Гард»):🔴 Ділянка на Миколаївщині,🔴 де річка прорізає
					давні докембрійські граніти віком до 2 млрд років.🔴 Висота скелястих берегів сягає 40–50
					метрів.🔴
				</aside>
			</section>
			<section data-background-image="/Media/PivdeniyBug/slide53.jpg">
				<div class="main">
					<h3>Актовський та Арбузинський каньйони:</h3>

					<p class="fragment fade-up">
						Розташовані на притоці Мертвовод<span class="fragment"
							>. Відомі як «Долина Диявола» — єдиний у Європі комплекс скель та гранітних валунів</span
						><span class="fragment">, що за ландшафтом нагадує каньйони Північної Америки.</span>
					</p>
				</div>
				<aside class="notes">
					Актовський та Арбузинський каньйони:🔴 Розташовані на притоці Мертвовод.🔴 Відомі як
					«Долина Диявола» — єдиний у Європі комплекс скель та гранітних валунів,🔴 що за ландшафтом
					нагадує каньйони Північної Америки.🔴
				</aside>
			</section>
			<section data-background-image="/Media/PivdeniyBug/slide54.jpg">
				<aside class="notes">А це Арбузинський каньйон🔴</aside>
			</section>
			<section data-background-image="/Media/PivdeniyBug/slide55.jpg">
				<div class="main">
					<h3>Мигійські пороги:</h3>

					<p class="fragment fade-up">
						Найвідоміша каскадна ділянка порогів<span class="fragment"
							>&nbsp;(Інтеграл, Червоні ворота)</span
						><span class="fragment">, де шум води чути за сотні метрів.</span>
					</p>
				</div>
				<aside class="notes">
					Мигійські пороги:🔴 Найвідоміша каскадна ділянка порогів🔴 (Інтеграл, Червоні ворота),🔴
					де шум води чути за сотні метрів.
				</aside>
			</section>
		</section>
		<section data-background-image="/Media/PivdeniyBug/slide7.gif">
			<div class="main">
				<h3>Господарське використання та значення</h3>
				<ul>
					<li class="fragment fade-up">
						Водопостачання:<span class="fragment"
							>&nbsp;Головне джерело питної й технічної води для</span
						><span class="fragment">&nbsp;Вінниці</span><span class="fragment">, Хмельницького</span
						><span class="fragment">, Первомайська</span><span class="fragment"
							>&nbsp;та інших міст.</span
						>
					</li>
					<li class="fragment fade-up">
						Енергетика:<span class="fragment">&nbsp;Каскад малих і середніх ГЕС</span><span
							class="fragment">&nbsp;(Ладижанська, Олександрівська)</span
						><span class="fragment">, Ташлицька ГАЕС</span><span class="fragment"
							>; охолодження реакторів Південноукраїнської АЕС.</span
						>
					</li>
					<li class="fragment fade-up">
						Сільське господарство:<span class="fragment"
							>&nbsp;Зрошення полів у посушливих південних районах</span
						><span class="fragment">&nbsp;та рибництво.</span>
					</li>
					<li class="fragment fade-up">
						День Південного Бугу:<span class="fragment">&nbsp;Щороку відзначається 22 травня</span
						><span class="fragment">&nbsp;з метою привернення уваги до збереження річки.</span>
					</li>
				</ul>
			</div>
			<aside class="notes">
				Господарське використання та значення🔴 Водопостачання:🔴 Головне джерело питної й технічної
				води для🔴 Вінниці,🔴 Хмельницького,🔴 Первомайська🔴 та інших міст.🔴 Енергетика:🔴 Каскад
				малих і середніх ГЕС🔴 (Ладижинська, Олександрівська),🔴 Ташлицька ГАЕС;🔴 охолодження
				реакторів Південноукраїнської АЕС.🔴 Сільське господарство:🔴 Зрошення полів у посушливих
				південних районах🔴 та рибництво.🔴 День Південного Бугу:🔴 Щороку відзначається 22 травня🔴
				з метою привернення уваги до збереження річки.🔴
			</aside>
		</section>
		<section>
			<section data-background-image="/Media/PivdeniyBug/slide8.jpg">
				<div class="main">
					<h3>Судноплавство на річці</h3>
					<ul>
						<li class="fragment fade-up">
							Історія:<span class="fragment"
								>&nbsp;У XVIII–XX ст. річкою активно перевозили зерно</span
							><span class="fragment">, ліс і будівельні матеріали</span><span class="fragment"
								>; у 1990-х роках судноплавство занепало</span
							><span class="fragment">&nbsp; через замулення та відсутність шлюзів.</span>
						</li>
						<li class="fragment fade-up">
							Сучасний стан:<span class="fragment"
								>&nbsp;Регулярне вантажне й пасажирське судноплавство можливе лише в пониззі</span
							><span class="fragment">&nbsp; - від міста Вознесенськ до гирла</span>
						</li>
						<li class="fragment fade-up">
							Відродження (з 2010-х років):<span class="fragment"
								>&nbsp;Завдяки днопоглиблювальним роботам компанія «НІБУЛОН»</span
							><span class="fragment"
								>&nbsp; відновила перевезення зерна баржами та запустила пасажирські рейси суднами
								на підводних крилах</span
							><span class="fragment">&nbsp; («Ракетами») до Миколаєва</span><span class="fragment"
								>&nbsp;та Кінбурнської коси.</span
							>
						</li>
					</ul>
				</div>
				<aside class="notes">
					Судноплавство на річці🔴 Історія:🔴 У XVIII–XX ст. річкою активно перевозили зерно,🔴 ліс
					і будівельні матеріали;🔴 у 1990-х роках судноплавство занепало🔴 через замулення та
					відсутність шлюзів.🔴 Сучасний стан:🔴 Регулярне вантажне й пасажирське судноплавство
					можливе лише в пониззі🔴 — від міста Вознесенськ до гирла (близько 150 км).🔴 Відродження
					(з 2010-х років):🔴 Завдяки днопоглиблювальним роботам компанія «НІБУЛОН»🔴 відновила
					перевезення зерна баржами та запустила пасажирські рейси суднами на підводних крилах🔴
					(«Ракетами») до Миколаєва🔴 та Кінбурнської коси.🔴
				</aside>
			</section>
			<section data-background-image="/Media/PivdeniyBug/slide82.jpg">
				<div class="main">
					<h3>Рафтинг та водний туризм</h3>
					<ul>
						<li class="fragment fade-up">
							Мекка рафтингу в Україні:<span class="fragment">&nbsp;Пороги біля села Мигія</span
							><span class="fragment">&nbsp;(Миколаївська область)</span><span class="fragment"
								>&nbsp; - найпопулярніше місце для сплавів на рафтах</span
							><span class="fragment">, байдарках</span><span class="fragment"
								>&nbsp;і катамаранах у країні.</span
							>
						</li>
						<li class="fragment fade-up">
							Сезонність:<span class="fragment">&nbsp;Сплави тривають з квітня по жовтень</span
							><span class="fragment">, оскільки завдяки гранітному руслу</span><span
								class="fragment">&nbsp;та підживленню з ГЕС</span
							><span class="fragment"
								>&nbsp;рівень води дозволяє проходити пороги навіть улітку.</span
							>
						</li>
						<li class="fragment fade-up">
							Спорт і відпочинок:<span class="fragment"
								>&nbsp;Тут діє природна траса для водного слалому світового рівня</span
							><span class="fragment">, відбуваються чемпіонати України</span><span class="fragment"
								>, а скелі навколо порогів використовують альпіністи та скелелази.</span
							>
						</li>
					</ul>
				</div>
				<aside class="notes">
					Рафтинг та водний туризм🔴 Мекка рафтингу в Україні:🔴 Пороги біля села Мигія🔴
					(Миколаївська область)🔴 — найпопулярніше місце для сплавів на рафтах,🔴 байдарках і
					катамаранах у країні.🔴 Сезонність:🔴 Сплави тривають з квітня по жовтень,🔴 оскільки
					завдяки гранітному руслу🔴 та підживленню з ГЕС🔴 рівень води дозволяє проходити пороги
					навіть улітку.🔴 Спорт і відпочинок:🔴 Тут діє природна траса для водного слалому
					світового рівня,🔴 відбуваються чемпіонати України,🔴 а скелі навколо порогів
					використовують альпіністи та скелелази.🔴
				</aside>
			</section>
		</section>
		<section>
			<section data-background-image="/Media/PivdeniyBug/slide9.jpg">
				<div class="main">
					<h3>Екологічні проблеми річки</h3>
					<ul>
						<li class="fragment fade-up">
							Надмірна зарегульованість стоку: На річці та її притоках збудовано десятки водосховищ
							і тисячі ставків. Це сповільнило течію, погіршило самоочищення води та спричинило
							замулення.
						</li>
						<li class="fragment fade-up">
							Обміління та пересихання: Великий забір води на зрошення, промисловість і спекотне
							літо призводять до критичного падіння рівня води.
						</li>
					</ul>
				</div>
				<aside class="notes">
					Екологічні проблеми річки🔴 Надмірна зарегульованість стоку: На річці та її притоках
					збудовано десятки водосховищ і тисячі ставків. Це сповільнило течію, погіршило
					самоочищення води та спричинило замулення.🔴 Обміління та пересихання: Великий забір води
					на зрошення, промисловість і спекотне літо призводять до критичного падіння рівня води.🔴
				</aside>
			</section>
			<section data-background-image="/Media/PivdeniyBug/slide92.jpg">
				<div class="main">
					<ul>
						<li>
							Забруднення: Потрапляння недостатньо очищених комунальних стоків, а також змив добрив
							і пестицидів із розораних берегів.
						</li>
						<li class="fragment fade-up">
							«Цвітіння» води (евтрофікація): У стоячій воді водосховищ влітку масово розмножуються
							синьо-зелені водорості, що викликає дефіцит кисню та замор риби.
						</li>
						<li class="fragment fade-up">
							Зменшення популяції риб: Греблі перекрили шляхи нересту цінних прохідних риб
							(осетрових, рибця, шемаї).
						</li>
					</ul>
				</div>
				<aside class="notes">
					Забруднення: Потрапляння недостатньо очищених комунальних стоків, а також змив добрив і
					пестицидів із розораних берегів.🔴 «Цвітіння» води (евтрофікація): У стоячій воді
					водосховищ влітку масово розмножуються синьо-зелені водорості, що викликає дефіцит кисню
					та замор риби.🔴 Зменшення популяції риб: Греблі перекрили шляхи нересту цінних прохідних
					риб (осетрових, рибця, шемаї).🔴
				</aside>
			</section>
		</section>
		<section data-background-image="/Media/PivdeniyBug/theend.gif">
			<h1 class="changetextcolor">УВАГА! Дякую за увагу!</h1>
		</section>
		<section data-background-image="/Media/PivdeniyBug/theend1.gif">
			<div class="main">
				<p>
					Це експерементальний формат який трішки важчий за павер поїнт, такшо накидайте лайків
					будь-ласка, роблю через візшуал студіо код
				</p>
				<p class="spoiler">Текст презинтації згенеровано ШІ</p>
				<img src="/Media/PivdeniyBug/theend12.jpg" alt="Рома попросив добавить" />
			</div>
		</section>
		<section data-background-image="/Media/PivdeniyBug/theend3.gif">
			<h1 class="changetextcolor">Допобачення!</h1>
		</section>
	</div>
</div>

<style>
	:global(html, body) {
		width: 100%;
		height: 100%;
		margin: 0;
		padding: 0;
		overflow: hidden;
	}
	.reveal {
		background-color: #bbb;
	}
	.main {
		background-color: #00000030;
		backdrop-filter: blur(2px);
		border-radius: 32px;
		padding: 16px;
		justify-items: center;
	}
	.main > * {
		color: #ffffff;
		text-align: left;
	}
	.changetextcolor {
		color: #ffffffcc;
	}
	.spoiler {
		color: #ffffff55;
	}
</style>
