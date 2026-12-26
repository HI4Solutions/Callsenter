// The Norwegian texts give the keys their types: t("login.title") is checked when it compiles.
import type { Locale } from "@veriqall/shared";
import type account from "../../messages/nb/account.json";
import type calls from "../../messages/nb/calls.json";
import type admin from "../../messages/nb/admin.json";
import type common from "../../messages/nb/common.json";
import type complaints from "../../messages/nb/complaints.json";
import type confirm from "../../messages/nb/confirm.json";
import type customers from "../../messages/nb/customers.json";
import type dashboard from "../../messages/nb/dashboard.json";
import type domain from "../../messages/nb/domain.json";
import type economy from "../../messages/nb/economy.json";
import type landing from "../../messages/nb/landing.json";
import type languages from "../../messages/nb/languages.json";
import type legal from "../../messages/nb/legal.json";
import type login from "../../messages/nb/login.json";
import type org from "../../messages/nb/org.json";
import type shell from "../../messages/nb/shell.json";
import type threads from "../../messages/nb/threads.json";
import type products from "../../messages/nb/products.json";
import type sales from "../../messages/nb/sales.json";
import type work from "../../messages/nb/work.json";

export interface Messages {
  common: typeof common;
  shell: typeof shell;
  login: typeof login;
  account: typeof account;
  confirm: typeof confirm;
  languages: typeof languages;
  domain: typeof domain;
  org: typeof org;
  threads: typeof threads;
  calls: typeof calls;
  work: typeof work;
  sales: typeof sales;
  customers: typeof customers;
  products: typeof products;
  complaints: typeof complaints;
  economy: typeof economy;
  dashboard: typeof dashboard;
  admin: typeof admin;
  landing: typeof landing;
  legal: typeof legal;
}

declare module "next-intl" {
  interface AppConfig {
    Locale: Locale;
    Messages: Messages;
  }
}
