import json
import os

from telegram import Update, InlineKeyboardButton, InlineKeyboardMarkup
from telegram.ext import (
    Application,
    CommandHandler,
    CallbackQueryHandler,
    ContextTypes,
    MessageHandler,
    filters,
)

CONFIG = "config.json"

DEFAULT = {
    "bot_token": "PASTE_NEW_BOT_TOKEN_HERE",
    "admin_id": "8660373585",
    "title": "💎 ASHOK HACK 💎",
    "upi": "yourupi@upi",
    "support": "@your_support",
    "update": "🟢 Latest update available.",
    "reseller": "👑 Contact support for reseller upgrade.",
    "products": [
        {"name": "📘 Product 1", "price": "49"},
        {"name": "📗 Product 2", "price": "99"},
        {"name": "📙 Product 3", "price": "149"},
    ],
}


def save_config():
    with open(CONFIG, "w", encoding="utf-8") as f:
        json.dump(cfg, f, ensure_ascii=False, indent=2)


def load_config():
    if not os.path.exists(CONFIG):
        with open(CONFIG, "w", encoding="utf-8") as f:
            json.dump(DEFAULT, f, ensure_ascii=False, indent=2)

    try:
        with open(CONFIG, encoding="utf-8") as f:
            data = json.load(f)
    except (json.JSONDecodeError, OSError):
        data = DEFAULT.copy()

    # Keep missing keys from breaking the bot.
    for key, value in DEFAULT.items():
        if key not in data:
            data[key] = value

    if not isinstance(data.get("products"), list):
        data["products"] = []

    return data


cfg = load_config()
TOKEN = str(cfg.get("bot_token", "")).strip()

try:
    ADMIN_ID = int(str(cfg.get("admin_id", "")).strip())
except ValueError:
    ADMIN_ID = 0


def is_admin(user_id: int) -> bool:
    return user_id == ADMIN_ID


def home_keyboard():
    return InlineKeyboardMarkup([
        [InlineKeyboardButton("🛒 SHOP NOW", callback_data="shop")],
        [
            InlineKeyboardButton("👤 PROFILE", callback_data="profile"),
            InlineKeyboardButton("💰 ADD BALANCE", callback_data="balance"),
        ],
        [
            InlineKeyboardButton("🔑 MY KEYS", callback_data="keys"),
            InlineKeyboardButton("📖 HOW TO USE", callback_data="how"),
        ],
        [
            InlineKeyboardButton("🟢 UPDATE", callback_data="update"),
            InlineKeyboardButton("🔴 SUPPORT", callback_data="support"),
        ],
        [InlineKeyboardButton("👑 RESELLER", callback_data="reseller")],
    ])


def admin_keyboard():
    return InlineKeyboardMarkup([
        [InlineKeyboardButton("📦 PRODUCTS", callback_data="a_products")],
        [
            InlineKeyboardButton("➕ ADD PRODUCT", callback_data="a_add"),
            InlineKeyboardButton("✏️ EDIT PRODUCT", callback_data="a_edit"),
        ],
        [InlineKeyboardButton("🗑 DELETE PRODUCT", callback_data="a_delete")],
        [
            InlineKeyboardButton("💳 EDIT UPI", callback_data="a_upi"),
            InlineKeyboardButton("🆘 EDIT SUPPORT", callback_data="a_support"),
        ],
        [
            InlineKeyboardButton("📢 EDIT UPDATE", callback_data="a_update"),
            InlineKeyboardButton("👑 EDIT RESELLER", callback_data="a_reseller"),
        ],
        [InlineKeyboardButton("🏷 EDIT TITLE", callback_data="a_title")],
        [InlineKeyboardButton("🏠 HOME", callback_data="home")],
    ])


def cancel_keyboard():
    return InlineKeyboardMarkup([
        [InlineKeyboardButton("❌ CANCEL", callback_data="admin")]
    ])


def products_text():
    products = cfg.get("products", [])
    if not products:
        return "No products available."

    lines = []
    for i, product in enumerate(products, start=1):
        name = str(product.get("name", "Unnamed"))
        price = str(product.get("price", "0"))
        lines.append(f"{i}. {name} — ₹{price}")
    return "\n".join(lines)


def clear_state(context):
    context.user_data.pop("admin_action", None)
    context.user_data.pop("edit_index", None)


async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    clear_state(context)
    await update.message.reply_text(
        f"{cfg['title']}\n\n🎉 Welcome!\n\n👇 Select an option:",
        reply_markup=home_keyboard(),
    )


async def myid(update: Update, context: ContextTypes.DEFAULT_TYPE):
    await update.message.reply_text(
        f"🆔 Your Telegram ID: {update.effective_user.id}"
    )


async def admin_cmd(update: Update, context: ContextTypes.DEFAULT_TYPE):
    if not is_admin(update.effective_user.id):
        await update.message.reply_text("⛔ Admin access denied.")
        return

    clear_state(context)
    await update.message.reply_text(
        "👑 ADMIN PANEL\n\nSelect what you want to manage:",
        reply_markup=admin_keyboard(),
    )


async def cancel_cmd(update: Update, context: ContextTypes.DEFAULT_TYPE):
    if not is_admin(update.effective_user.id):
        return
    clear_state(context)
    await update.message.reply_text(
        "❌ Cancelled.\n\n👑 ADMIN PANEL:",
        reply_markup=admin_keyboard(),
    )


async def helpadmin(update: Update, context: ContextTypes.DEFAULT_TYPE):
    if is_admin(update.effective_user.id):
        await update.message.reply_text(
            "👑 Admin help\n\n"
            "➕ Add: Product Name | Price\n"
            "✏️ Edit: send product number, then Name | Price\n"
            "🗑 Delete: send product number\n"
            "💳 UPI / 🆘 Support / 📢 Update / 👑 Reseller / 🏷 Title: send new text.\n\n"
            "Use /cancel anytime to stop the current action."
        )


async def handle_text(update: Update, context: ContextTypes.DEFAULT_TYPE):
    if not update.message or not update.message.text:
        return

    if not is_admin(update.effective_user.id):
        return

    action = context.user_data.get("admin_action")
    if not action:
        return

    value = update.message.text.strip()
    if not value:
        await update.message.reply_text("❌ Empty value. Please send something.")
        return

    # ADD PRODUCT
    if action == "add":
        if "|" not in value:
            await update.message.reply_text(
                "❌ Wrong format.\n\nUse:\nProduct Name | Price",
                reply_markup=cancel_keyboard(),
            )
            return

        name, price = [x.strip() for x in value.split("|", 1)]
        if not name or not price:
            await update.message.reply_text(
                "❌ Both product name and price are required.\n\n"
                "Use: Product Name | Price",
                reply_markup=cancel_keyboard(),
            )
            return

        cfg.setdefault("products", []).append({
            "name": name,
            "price": price,
        })
        save_config()
        clear_state(context)

        await update.message.reply_text(
            f"✅ Product added!\n\n📦 {name}\n💰 ₹{price}",
            reply_markup=admin_keyboard(),
        )
        return

    # SELECT PRODUCT TO EDIT
    if action == "edit":
        try:
            index = int(value) - 1
            if index < 0 or index >= len(cfg.get("products", [])):
                raise ValueError
        except ValueError:
            await update.message.reply_text(
                "❌ Invalid product number.\n\n"
                f"Available: 1-{len(cfg.get('products', [])) or 0}",
                reply_markup=cancel_keyboard(),
            )
            return

        context.user_data["edit_index"] = index
        context.user_data["admin_action"] = "edit_value"

        product = cfg["products"][index]
        await update.message.reply_text(
            f"✏️ Current product:\n"
            f"{product.get('name', '')} — ₹{product.get('price', '')}\n\n"
            "Send the new details:\n"
            "Name | Price",
            reply_markup=cancel_keyboard(),
        )
        return

    # SAVE EDITED PRODUCT
    if action == "edit_value":
        if "|" not in value:
            await update.message.reply_text(
                "❌ Wrong format.\n\nUse:\nName | Price",
                reply_markup=cancel_keyboard(),
            )
            return

        name, price = [x.strip() for x in value.split("|", 1)]
        index = context.user_data.get("edit_index")

        if not isinstance(index, int) or index < 0 or index >= len(cfg.get("products", [])):
            clear_state(context)
            await update.message.reply_text(
                "❌ Edit session expired. Start again from ADMIN.",
                reply_markup=admin_keyboard(),
            )
            return

        if not name or not price:
            await update.message.reply_text(
                "❌ Name and price cannot be empty.",
                reply_markup=cancel_keyboard(),
            )
            return

        cfg["products"][index] = {"name": name, "price": price}
        save_config()
        clear_state(context)

        await update.message.reply_text(
            f"✅ Product updated!\n\n📦 {name}\n💰 ₹{price}",
            reply_markup=admin_keyboard(),
        )
        return

    # DELETE PRODUCT
    if action == "delete":
        try:
            index = int(value) - 1
            if index < 0 or index >= len(cfg.get("products", [])):
                raise ValueError
        except ValueError:
            await update.message.reply_text(
                "❌ Invalid product number.\n\n"
                f"Available: 1-{len(cfg.get('products', [])) or 0}",
                reply_markup=cancel_keyboard(),
            )
            return

        removed = cfg["products"].pop(index)
        save_config()
        clear_state(context)

        await update.message.reply_text(
            f"🗑 Product deleted:\n{removed.get('name', 'Unnamed')}",
            reply_markup=admin_keyboard(),
        )
        return

    # SIMPLE SETTINGS
    key_map = {
        "upi": "upi",
        "support": "support",
        "update": "update",
        "reseller": "reseller",
        "title": "title",
    }

    key = key_map.get(action)
    if key:
        cfg[key] = value
        save_config()
        clear_state(context)

        await update.message.reply_text(
            f"✅ {key.upper()} updated successfully.",
            reply_markup=admin_keyboard(),
        )
        return


async def buttons(update: Update, context: ContextTypes.DEFAULT_TYPE):
    query = update.callback_query
    await query.answer()
    data = query.data

    # Admin cancellation / panel
    if data == "admin":
        if not is_admin(query.from_user.id):
            await query.edit_message_text("⛔ Admin access denied.")
            return

        clear_state(context)
        await query.edit_message_text(
            "👑 ADMIN PANEL\n\nSelect what you want to manage:",
            reply_markup=admin_keyboard(),
        )
        return

    # Home/shop
    if data == "home":
        clear_state(context)
        await query.edit_message_text(
            f"{cfg['title']}\n\n👇 Select an option:",
            reply_markup=home_keyboard(),
        )
        return

    if data == "shop":
        rows = [
            [
                InlineKeyboardButton(
                    f"{p.get('name', 'Product')} — ₹{p.get('price', '0')}",
                    callback_data=f"prod:{i}",
                )
            ]
            for i, p in enumerate(cfg.get("products", []))
        ]
        if not rows:
            rows = [[InlineKeyboardButton("No products", callback_data="noop")]]

        rows.append([InlineKeyboardButton("🏠 HOME", callback_data="home")])
        await query.edit_message_text(
            "🛒 SHOP NOW",
            reply_markup=InlineKeyboardMarkup(rows),
        )
        return

    if data == "noop":
        return

    if data.startswith("prod:"):
        try:
            index = int(data.split(":", 1)[1])
            product = cfg["products"][index]
        except (ValueError, IndexError, KeyError):
            await query.edit_message_text(
                "❌ Product no longer exists.",
                reply_markup=InlineKeyboardMarkup([
                    [InlineKeyboardButton("⬅️ SHOP", callback_data="shop")],
                    [InlineKeyboardButton("🏠 HOME", callback_data="home")],
                ]),
            )
            return

        await query.edit_message_text(
            f"📦 {product.get('name', 'Product')}\n"
            f"💵 ₹{product.get('price', '0')}\n\n"
            "Contact support to order.",
            reply_markup=InlineKeyboardMarkup([
                [InlineKeyboardButton("⬅️ SHOP", callback_data="shop")],
                [InlineKeyboardButton("🏠 HOME", callback_data="home")],
            ]),
        )
        return

    # Normal user pages
    if data == "profile":
        await query.edit_message_text(
            f"👤 PROFILE\n\n🆔 {query.from_user.id}\n💰 Balance: ₹0",
            reply_markup=InlineKeyboardMarkup([
                [InlineKeyboardButton("🏠 HOME", callback_data="home")]
            ]),
        )
        return

    pages = {
        "balance": f"💰 ADD BALANCE\n\nUPI: {cfg['upi']}",
        "keys": "🔑 MY KEYS\n\nNo keys available.",
        "how": "📖 HOW TO USE\n\nShop → Product → Contact support.",
        "update": f"🟢 UPDATE\n\n{cfg['update']}",
        "support": f"🔴 SUPPORT\n\n{cfg['support']}",
        "reseller": f"👑 RESELLER\n\n{cfg['reseller']}",
    }

    if data in pages:
        await query.edit_message_text(
            pages[data],
            reply_markup=InlineKeyboardMarkup([
                [InlineKeyboardButton("🏠 HOME", callback_data="home")]
            ]),
        )
        return

    # Admin-only functions
    if not is_admin(query.from_user.id):
        await query.edit_message_text("⛔ Admin access denied.")
        return

    if data == "a_products":
        await query.edit_message_text(
            "📦 PRODUCTS\n\n" + products_text(),
            reply_markup=admin_keyboard(),
        )
        return

    actions = {
        "a_add": (
            "add",
            "➕ ADD PRODUCT\n\n"
            "Send in this format:\n"
            "Product Name | Price\n\n"
            "Example:\n"
            "📱 Redmi Tool | 99",
        ),
        "a_edit": (
            "edit",
            "✏️ EDIT PRODUCT\n\n"
            "Send product number:\n"
            + products_text(),
        ),
        "a_delete": (
            "delete",
            "🗑 DELETE PRODUCT\n\n"
            "Send the product number to delete:\n\n"
            + products_text(),
        ),
        "a_upi": ("upi", "💳 Send new UPI:"),
        "a_support": ("support", "🆘 Send new support text/username:"),
        "a_update": ("update", "📢 Send new update text:"),
        "a_reseller": ("reseller", "👑 Send new reseller text:"),
        "a_title": ("title", "🏷 Send new bot title:"),
    }

    if data in actions:
        action, message = actions[data]
        context.user_data["admin_action"] = action
        context.user_data.pop("edit_index", None)

        await query.edit_message_text(
            message,
            reply_markup=cancel_keyboard(),
        )


def main():
    if not TOKEN or TOKEN == "PASTE_NEW_BOT_TOKEN_HERE":
        raise SystemExit(
            "config.json me bot_token set karo. "
            "BotFather se mila token yahan paste karo."
        )

    app = Application.builder().token(TOKEN).build()

    # Commands are registered before the text handler.
    app.add_handler(CommandHandler("start", start))
    app.add_handler(CommandHandler("id", myid))
    app.add_handler(CommandHandler("admin", admin_cmd))
    app.add_handler(CommandHandler("cancel", cancel_cmd))
    app.add_handler(CommandHandler("helpadmin", helpadmin))

    app.add_handler(CallbackQueryHandler(buttons))

    # Do not let normal commands reach the admin text-state handler.
    app.add_handler(
        MessageHandler(
            filters.TEXT & ~filters.COMMAND,
            handle_text,
        )
    )

    print("🟢 ASHOK HACK BOT RUNNING...")
    app.run_polling()


if __name__ == "__main__":
    main()
