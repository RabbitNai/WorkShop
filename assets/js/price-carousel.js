(function() {

	// 價格卡片的預覽圖切換:一張卡片有兩張以上圖片時,加上左右箭頭和圓點。手機可直接滑。
	Array.prototype.forEach.call(document.querySelectorAll('.price-pic'), function(pic) {
		var track = pic.querySelector('.price-track'),
			count = track.querySelectorAll('img').length,
			dots = document.createElement('div');

		if (count < 2)
			return;

		function current() {
			return Math.round(track.scrollLeft / track.clientWidth);
		}

		function mark() {
			var at = current();

			Array.prototype.forEach.call(dots.children, function(dot, i) {
				dot.className = i === at ? 'on' : '';
			});
		}

		[['prev', '‹', '上一張', -1], ['next', '›', '下一張', 1]].forEach(function(def) {
			var button = document.createElement('button');

			button.type = 'button';
			button.className = def[0];
			button.textContent = def[1];
			button.setAttribute('aria-label', def[2]);
			button.addEventListener('click', function() {
				var next = (current() + def[3] + count) % count;

				track.scrollTo({ left: next * track.clientWidth, behavior: 'smooth' });
			});
			pic.appendChild(button);
		});

		dots.className = 'price-dots';

		for (var i = 0; i < count; i++)
			dots.appendChild(document.createElement('i'));

		pic.appendChild(dots);
		track.addEventListener('scroll', mark);
		mark();
	});

})();
