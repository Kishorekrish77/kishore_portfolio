# Kishore Portfolio — React + Django

## Start the project on macOS

1. Extract this folder to your Desktop.
2. Open the extracted `kishore-portfolio-final` folder.
3. Double-click `start.command`.
4. If macOS blocks it, open Terminal in this folder and run:
   `chmod +x start.command && ./start.command`
5. Keep the Terminal window open. The script starts Django and React and opens the portfolio.

## Local addresses

- Portfolio: http://localhost:5173/
- Django admin: http://127.0.0.1:8000/admin/
- Contact API: http://127.0.0.1:8000/api/contact/

## Django admin account

The project starts without a superuser. To create one, open a second Terminal window,
go to this folder and run:

`cd backend && .venv/bin/python manage.py createsuperuser`

Then log in at the Django admin address above. Contact form submissions appear under Contact messages.

## Before publishing

Replace placeholder GitHub, LinkedIn and email links in `src/App.jsx`.
Change Django's development secret key, set `DEBUG = False`, configure production hosts,
and deploy the frontend and backend with production settings. Do not expose the development
secret key or use the development server for public production hosting.
