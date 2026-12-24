(function() {

	// Skin 分頁的 3D 預覽。清單在 images/skin3d/skins.json:
	// [{ "file": "檔名.png", "name": "顯示名稱" }]。清單是空的時候整個區塊不顯示。
	var box = document.getElementById('viewer3d');

	if (!box)
		return;

	var BASE = 'images/skin3d/';

	fetch(BASE + 'skins.json', { cache: 'no-cache' })
		.then(function(response) { return response.ok ? response.json() : []; })
		.then(function(skins) {
			if (!skins.length)
				return;

			var script = document.createElement('script');
			script.src = 'assets/js/skinview3d.bundle.js';
			script.onload = function() { start(skins); };
			document.body.appendChild(script);
		})
		.catch(function() {});

	function start(skins) {
		var stage = box.querySelector('.viewer3d-stage'),
			canvas = stage.querySelector('canvas'),
			list = box.querySelector('.viewer3d-list'),
			title = box.querySelector('.viewer3d-name'),
			walk = box.querySelector('.viewer3d-walk'),
			reset = box.querySelector('.viewer3d-reset'),
			viewer;

		box.hidden = false;

		try {
			viewer = new skinview3d.SkinViewer({ canvas: canvas, width: stage.clientWidth, height: stage.clientHeight, zoom: 0.8 });
		} catch (error) {
			box.hidden = true;
			return;
		}

		// 不攔截滾輪和上下滑動,頁面才捲得動。
		viewer.controls.enableZoom = false;
		viewer.controls.enablePan = false;
		canvas.style.touchAction = 'pan-y';
		viewer.playerWrapper.rotation.y = -0.4;

		window.addEventListener('resize', function() {
			viewer.setSize(stage.clientWidth, stage.clientHeight);
		});

		function show(i) {
			viewer.loadSkin(BASE + skins[i].file);
			title.textContent = skins[i].name || '';
			Array.prototype.forEach.call(list.children, function(button, at) {
				button.setAttribute('aria-pressed', at === i ? 'true' : 'false');
			});
		}

		// 選單縮圖直接從皮膚檔裁出臉部(含外層)。
		skins.forEach(function(skin, i) {
			var button = document.createElement('button'),
				face = document.createElement('canvas'),
				image = new Image();

			button.type = 'button';
			button.title = skin.name || '';
			button.setAttribute('aria-label', skin.name || ('作品 ' + (i + 1)));
			face.width = face.height = 8;
			image.onload = function() {
				var context = face.getContext('2d');

				context.drawImage(image, 8, 8, 8, 8, 0, 0, 8, 8);
				context.drawImage(image, 40, 8, 8, 8, 0, 0, 8, 8);
			};
			image.src = BASE + skin.file;
			button.appendChild(face);
			button.addEventListener('click', function() { show(i); });
			list.appendChild(button);
		});

		list.hidden = skins.length < 2;

		walk.addEventListener('click', function() {
			var walking = !viewer.animation;

			viewer.animation = walking ? new skinview3d.WalkingAnimation() : null;
			walk.textContent = walking ? '停下來' : '走走看';
		});

		reset.addEventListener('click', function() {
			viewer.resetCameraPose();
			viewer.playerWrapper.rotation.set(0, -0.4, 0);
		});

		show(0);
	}

})();
