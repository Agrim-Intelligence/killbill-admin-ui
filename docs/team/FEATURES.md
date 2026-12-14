# Kaui features and who owns them

The admin UI is grouped into three features. Tests are tagged with one of them.

| Feature | Screens | Owner |
|---|---|---|
| Admin Features | Tenants, Custom Fields, Tag Definitions, Embedded page, What's new, Accounts | Platform team |
| Invoicing | Invoices, Payments | Billing team |
| Tagging | Tags, Allowed Users | Platform team |

## Notes per feature
- **Admin Features**: the Tenants screen is the first stop after sign-in; every other admin screen depends on a tenant being chosen.
- **Invoicing**: invoice and payment lists are read-only in the admin UI; changes happen through the Kill Bill API.
- **Tagging**: tag definitions are shared by every tenant; tags themselves belong to one tenant.
