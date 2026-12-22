import { Lodash as _ } from "@nsnanocat/util";

/**
 * 首页标签页响应转换器。
 * Homepage tab response transformer.
 */
export default class Tab {
	/**
	 * 判断当前标签页请求或响应是否属于 iPad 客户端。
	 * Determine whether the current tab request or response belongs to an iPad client.
	 * @param {URL} url - 请求地址 / Request URL.
	 * @param {object} [headers] - 请求头 / Request headers.
	 * @param {object} [data] - 原始响应数据 / Original response data.
	 * @returns {boolean} 是否为 iPad 客户端 / Whether this is an iPad client.
	 */
	static isPad(url, headers = {}, data = {}) {
		const mobiApp = url?.searchParams?.get("mobi_app")?.toLowerCase();
		const device = url?.searchParams?.get("device")?.toLowerCase();
		const ua = String(headers?.["User-Agent"] ?? headers?.["user-agent"] ?? "");
		if (mobiApp === "ipad" || device === "pad" || /bili-hd\d*\//i.test(ua)) return true;
		if (data?.top_left?.url === "bilibili://root?bottom_tab_id=我的Bottom") return true;
		return Array.isArray(data?.bottom) && data.bottom.some(item => item?.uri === "bilibili://ipad_user_center/");
	}

	/**
	 * 用配置替换首页标签页响应内容。
	 * Replace homepage tab response content with configuration.
	 * @param {object} data - 首页标签页响应数据 / Homepage tab response data.
	 * @param {object} settings - 首页配置 / Homepage settings.
	 * @param {object} configs - 首页数据配置 / Homepage data configuration.
	 * @param {boolean} [ipad=false] - 是否为 iPad 客户端 / Whether this is an iPad client.
	 * @returns {void} 无返回值 / No return value.
	 */
	static replace(data, settings, configs, ipad = false) {
		// 顶栏左侧。
		// Top bar left.
		const topLeftKey = _.get(settings, "Home.Top_left");
		_.set(data, "top_left", ipad && topLeftKey === "mine" ? _.get(configs, "Tab.ipad.top_left") : _.get(configs, ["Tab", "top_left", topLeftKey]));
		if (!ipad) {
			// 顶栏右侧。
			// Top bar right.
			_.set(
				data,
				"top",
				_.get(configs, "Tab.top")
					.map(item => {
						if (_.get(settings, "Home.Top").includes(item.id)) return item;
					})
					.filter(Boolean)
					.map((item, index) => ({ ...item, pos: index + 1 })),
			);
			// 顶栏更多。
			// Top bar more.
			_.set(
				data,
				"top_more",
				_.get(configs, "Tab.top_more")
					.map(item => {
						if (_.get(settings, "Home.Top_more").includes(item.id)) return item;
					})
					.filter(Boolean)
					.map((item, index) => ({ ...item, pos: index + 1 })),
			);
		}
		// 标签栏。
		// Tab bar.
		_.set(data, "tab", Tab.#build(_.get(settings, "Home.Tab"), _.get(configs, "RegionList"), _.get(settings, "Home.Tab_default"), ipad ? _.get(configs, "Tab.ipad.tab") : undefined));
		// 底部导航栏。
		// Bottom navigation bar.
		const selectedBottom = _.get(settings, "Bottom");
		_.set(
			data,
			"bottom",
			_.get(configs, "Tab.bottom")
				.filter(item => selectedBottom.includes(item.id) || (ipad && item.id === "channel" && selectedBottom.includes("region")))
				.map((item, index) => {
					if (!ipad) return { ...item, pos: index + 1 };
					const override = _.get(configs, ["Tab", "ipad", "bottom", item.id]);
					const bottomItem = { ...item, ...override, pos: index + 1 };
					if (Array.isArray(item.dialog_items) && Array.isArray(override?.dialog_items)) {
						bottomItem.dialog_items = item.dialog_items.map((dialogItem, dialogIndex) => ({
							...dialogItem,
							id: override.dialog_items[dialogIndex] ?? dialogItem.id,
						}));
					}
					return bottomItem;
				}),
		);
	}

	/**
	 * 构造已配置的首页标签栏项目。
	 * Build configured homepage tab bar items.
	 * @param {string[]} uniqueIds - 分区唯一标识列表 / Region unique identifier list.
	 * @param {object} regionList - 分区配置 / Region configuration.
	 * @param {string} defaultTab - 默认标签页唯一标识 / Default tab unique identifier.
	 * @param {object} [overrides] - 平台标签覆盖项 / Platform tab overrides.
	 * @returns {Array<object>} 首页标签栏项目 / Homepage tab bar items.
	 */
	static #build(uniqueIds, regionList, defaultTab, overrides) {
		if (uniqueIds.length === 1 && uniqueIds[0] === "0") return [];
		return uniqueIds
			.map(uniqueId => {
				const item = _.get(regionList, ["items", uniqueId]);
				const override = overrides?.[uniqueId];
				const tab = {
					id: override?.id ?? Number(uniqueId),
					name: item.title,
					uri: override?.uri ?? item.url,
					tab_id: override?.tab_id ?? item.tab_id,
				};
				if (item.color) tab.color = item.color;
				if (uniqueId === defaultTab) tab.default_selected = 1;
				return tab;
			})
			.map((tab, index) => ({ ...tab, pos: index + 1 }));
	}
}
