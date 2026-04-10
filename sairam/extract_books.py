import openpyxl, json, re

wb = openpyxl.load_workbook(r'C:\Users\venka_uoi6c6\Downloads\UPDATED DEPT LIB FINAL.xlsx')
ws = wb['UPDATED LIST']

books = []
for row in ws.iter_rows(min_row=2, values_only=True):
    bid, title, author, publisher, year = row[0], row[1], row[2], row[3], row[4]
    if bid and title:
        books.append({
            'id': str(bid).strip(),
            'title': str(title).strip(),
            'author': str(author).strip() if author else '',
            'publisher': str(publisher).strip() if publisher else '',
            'year': str(year).strip() if year else ''
        })

print(f"Total books: {len(books)}")
# Write JS array
with open('books_all.js', 'w', encoding='utf-8') as f:
    f.write('const ALL_BOOKS_RAW = [\n')
    for b in books:
        title = b['title'].replace("'", "\\'").replace('"', '\\"')
        author = b['author'].replace("'", "\\'").replace('"', '\\"')
        publisher = b['publisher'].replace("'", "\\'").replace('"', '\\"')
        year = b['year'].replace("'", "\\'")
        f.write(f"  ['{b['id']}', '{title}', '{author}', '{publisher}', '{year}'],\n")
    f.write('];\n')
print("Done writing books_all.js")
