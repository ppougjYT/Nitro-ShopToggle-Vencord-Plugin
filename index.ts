import definePlugin from "@utils/types";

export default definePlugin({
    name: "HideNitroShop",
    description: "Completely hides the Nitro and Shop buttons in the sidebar.",
    authors: [{ name: "ppougj" }],

    start() {
        // Check every 1.5s in case Discord rerenders
        this.interval = setInterval(() => {
            document.querySelector('a[href="/store"]')?.closest("li")?.style.setProperty("display", "none");
            document.querySelector('a[href="/shop"]')?.closest("li")?.style.setProperty("display", "none");
        }, 1500);
    },

    stop() {
        clearInterval(this.interval);
        // Restore buttons when plugin is turned off
        document.querySelector('a[href="/store"]')?.closest("li")?.style.removeProperty("display");
        document.querySelector('a[href="/shop"]')?.closest("li")?.style.removeProperty("display");
    }
});
