<!-- Written by tools/reference.ts from `docs commands` on a running EiN: make reference, never by hand. -->

# Documents commands

The commands the documents module adds. They are there once the module is installed. 21 of them, by name. Every command also says this with `--help`; [Commands](../reference/commands.md) explains how to read an entry.

[correspondents](#correspondents) · [document-field](#document-field) · [document-fields](#document-fields) · [document-file](#document-file) · [document-merge](#document-merge) · [document-pages](#document-pages) · [document-scan](#document-scan) · [document-searchable](#document-searchable) · [document-set](#document-set) · [document-show](#document-show) · [document-split](#document-split) · [document-suggest](#document-suggest) · [document-tags](#document-tags) · [document-text](#document-text) · [document-types](#document-types) · [document-view](#document-view) · [document-views](#document-views) · [documents](#documents) · [documents-repair](#documents-repair) · [events-documents](#events-documents) · [search-paperwork](#search-paperwork)

## C

### `correspondents`

List the correspondents documents are from or to: the files in /archive/documents/correspondents, a name and other names each.

<small>reads only</small>

```text
correspondents
```

```bash
correspondents
```

With `JSON_OUTPUT=1`: Each correspondent: slug, path, name, aliases and how many documents name it.

## D

### `document-field`

Define a field documents may carry, or change the one of that name: its kind, the types of document it is offered for, a choice's options, a money field's currency, and the labels its value stands beside in a text, which suggest it. What is not given is kept.

<small>changes things</small>

```text
document-field [--kind=<string>] [--type=<string>] [--option=<string>] [--currency=<string>] [--find=<string>] <name>
```

| Argument | What it is                              |
| -------- | --------------------------------------- |
| `<name>` | the field's name, as the form shows it. |

| Option                | What it does                                                                                                |
| --------------------- | ----------------------------------------------------------------------------------------------------------- |
| `--kind=<string>`     | what its values are: text, number, money, date, yesno, document, choice; text unless said.                  |
| `--type=<string>`     | a type of document it is offered for, by name or slug, again for each; every document when none.            |
| `--option=<string>`   | a choice's option, again for each, or several separated by commas.                                          |
| `--currency=<string>` | a money field's currency when a value names none: SEK, GBP.                                                 |
| `--find=<string>`     | a label its value stands beside in a text, again for each, the most telling first: Förfallodatum, Due date. |

```bash
document-field Paid --kind yesno --type Invoice
document-field 'Policy number' --kind text --type Policy --find 'Policy number' --find Försäkringsnummer
document-field Amount --currency SEK
```

With `JSON_OUTPUT=1`: The field as its file now defines it.

### `document-fields`

List the fields a document may carry: the files in /archive/documents/fields, each a field's name, kind, the types it is offered for and the labels its value stands beside in a text.

<small>reads only</small>

```text
document-fields
```

```bash
document-fields
```

With `JSON_OUTPUT=1`: Each field: slug, path, name, kind, types, options, currency, find, and problem when its file has one.

### `document-file`

File documents into /archive/documents, each in the folder Where documents are filed (CFG_DOCUMENTS_PATH) makes of its date, correspondent and type.

<small>changes things</small>

```text
document-file <documents>...
```

| Argument         | What it is                                      |
| ---------------- | ----------------------------------------------- |
| `<documents>...` | the documents, from the inbox or filed already. |

```bash
document-file /archive/documents/inbox/scan.pdf
cd /archive/documents/inbox && document-file *.pdf
```

With `JSON_OUTPUT=1`: Each document filed: from where, its path now, and how many share links stopped working: to it (linksLeft), and to the photos it was made of, which go to the trash (photoLinksLeft).

### `document-merge`

Merge PDF documents into one, their pages one after another in the order given. It is described as the first of them is, and by the others where that says nothing, with the tags of all; only who may read every one of them may read it. Its text is read again, and the documents merged go to the trash together.

<small>changes things</small>

```text
document-merge [--output=<string>] <documents>...
```

| Argument         | What it is                     |
| ---------------- | ------------------------------ |
| `<documents>...` | the documents, PDFs, in order. |

| Option              | What it does                                           |
| ------------------- | ------------------------------------------------------ |
| `--output=<string>` | the PDF to make; the first document's name by default. |

```bash
document-merge contract-1.pdf contract-2.pdf -o contract.pdf
cd /archive/documents/inbox && document-merge "scan (1 of 3).pdf" "scan (2 of 3).pdf"
```

With `JSON_OUTPUT=1`: The document made (path), its page count, the documents merged (from), trashed, their entry in the trash, and how many share links stopped working as the photos they opened went to the trash (photoLinksLeft).

### `document-pages`

Turn, remove and reorder a PDF document's pages, each named by its number in the document as it is. The new PDF takes the document's name, permissions and description, its text is read again, and the old one goes to the trash. With no change asked for, say how many pages it has and draw them small on one picture.

<small>changes things</small>

```text
document-pages [--rotate=<string>] [--delete=<string>] [--order=<string>] <document>
```

| Argument     | What it is           |
| ------------ | -------------------- |
| `<document>` | the document, a PDF. |

| Option              | What it does                                                                                                                         |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `--rotate=<string>` | degrees clockwise to turn a page, \<page>:\<degrees>, several separated by commas: 2:90,3:180; or degrees alone for every page: 180. |
| `--delete=<string>` | the pages to remove, separated by commas: 3,4.                                                                                       |
| `--order=<string>`  | the pages in their new order, separated by commas, every page that is not removed named once: 3,1,2.                                 |

```bash
document-pages scan.pdf --rotate 180
document-pages scan.pdf --rotate 2:90 --delete 3 --order 4,1,2
document-pages scan.pdf
```

With `JSON_OUTPUT=1`: The document (path) and its page count; after a change trashed, the old one's entry in the trash; without one sheet, the picture of its first 500 pages: its path, the columns, the tile's size and each page's size in it.

### `document-scan`

Make photos of a paper a document: each page found in its photo, flattened, stood up and evenly lit, one PDF of them in their order, the photos kept until it is filed. A share link to a photo opens that photo alone, not the document. With --inbox, as the documents inbox does with a photo put in it: one loose in the inbox becomes a document of its own, and those in a folder of the inbox one together once no photo has come into it for a minute.

<small>changes things</small>

```text
document-scan [--to=<string>] [--inbox] <photos>...
```

| Argument      | What it is                         |
| ------------- | ---------------------------------- |
| `<photos>...` | the photos, a page each, in order. |

| Option          | What it does                                                                                          |
| --------------- | ----------------------------------------------------------------------------------------------------- |
| `--to=<string>` | the PDF to make; beside the first photo, named after it, by default.                                  |
| `--inbox`       | make the document the inbox makes of this photo: itself alone, or its inbox folder's photos together. |

```bash
document-scan /archive/documents/inbox/IMG_4003.HEIC
cd /archive/documents/inbox && document-scan IMG_4001.HEIC IMG_4002.HEIC --to "Housing association notice.pdf"
```

With `JSON_OUTPUT=1`: The document made (path), the photos it was made of, for each page where it lay in its photo (corners, null when it filled it), the quarter turns and degrees it was turned by, and its size; or skipped, and why nothing was made.

### `document-searchable`

Make scanned documents' searchable PDFs: a scanned PDF's or a photographed page's text read and laid invisibly over the words, kept beside the original as searchable.pdf.

<small>changes things</small>

```text
document-searchable <documents>...
```

| Argument         | What it is                       |
| ---------------- | -------------------------------- |
| `<documents>...` | the documents, PDFs or pictures. |

```bash
document-searchable /archive/documents/inbox/scan.pdf
```

With `JSON_OUTPUT=1`: Each document: its path, copy (the searchable PDF, when one was made), pages, read, turned, and skipped with why when none could be.

### `document-set`

Say what a document is: its title, correspondent, type, date, tags, archive serial number, note and its fields' values; one given empty is taken away.

<small>changes things</small>

```text
document-set [--title=<string>] [--correspondent=<string>] [--type=<string>] [--date=<string>] [--tags=<string>] [--asn=<string>] [--note=<string>] [--field=<string>] <document>
```

| Argument     | What it is                   |
| ------------ | ---------------------------- |
| `<document>` | the document file, anywhere. |

| Option                     | What it does                                                                                                                              |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `--title=<string>`         | what it is called; empty for its file name.                                                                                               |
| `--correspondent=<string>` | who sent it, or whom it was sent to: a correspondent by name, other name or slug; a new name makes one.                                   |
| `--type=<string>`          | what kind of document it is, as a correspondent is given: Invoice, Receipt.                                                               |
| `--date=<string>`          | its own date, YYYY-MM-DD, or YYYY-MM when only the month is known.                                                                        |
| `--tags=<string>`          | its tags, separated by commas; they replace the ones it has.                                                                              |
| `--asn=<string>`           | its archive serial number, the one on the paper copy, or next for the next free one.                                                      |
| `--note=<string>`          | a note about it.                                                                                                                          |
| `--field=<string>`         | a field's value, as \<field>=\<value> by its name or slug, again for each field: amount=1250.00, due=2026-12-31; \<field>= takes it away. |

```bash
document-set inbox/scan.pdf --correspondent 'Kowhai Energy' --type Invoice --date 2025-09-05
document-set inbox/scan.pdf --asn next --tags home,electricity
document-set inbox/bill.pdf --field amount=713,00 --field due=2025-09-30
```

With `JSON_OUTPUT=1`: The document as it is now.

### `document-show`

Say what is known about a document: its title, correspondent, type, date, tags, archive serial number, note and fields, such as what it costs and when it is due or expires; document-text prints what it says.

<small>reads only</small>

```text
document-show <document>
```

| Argument     | What it is         |
| ------------ | ------------------ |
| `<document>` | the document file. |

```bash
document-show /archive/documents/inbox/scan.pdf
```

With `JSON_OUTPUT=1`: The document: path, name, title, mimetype, inbox, correspondent, documentType, documentDate, tags, asn, note, fields, addedAt.

### `document-split`

Cut a batch scan into the documents it holds, each a PDF beside it, the scan kept until they are all filed. Its pages are read for separator sheets, as Separator sheets (CFG_DOCUMENTS_SEPARATOR) says, and blank pages are left out; or it is cut at the pages --at names, or before those --before names. One cut by hand outside the inbox goes to the trash at once, its parts keeping whom it is from, its type, date and tags. A barcode ASN\<number> on a document gives it its archive serial number.

<small>changes things</small>

```text
document-split [--at=<string>] [--before=<string>] <pdf>
```

| Argument | What it is             |
| -------- | ---------------------- |
| `<pdf>`  | the batch scan, a PDF. |

| Option              | What it does                                                                        |
| ------------------- | ----------------------------------------------------------------------------------- |
| `--at=<string>`     | the separator pages, left out, separated by commas: 3,5. Every other page is kept.  |
| `--before=<string>` | the pages a new document begins with, separated by commas: 3,5. Every page is kept. |

```bash
document-split /archive/documents/inbox/20251206_140517.pdf
document-split /archive/documents/inbox/scan.pdf --at 3,5
document-split two-letters.pdf --before 3
```

With `JSON_OUTPUT=1`: The PDF (path), its page count (pages), the separator pages, and the parts cut with their pages and archive serial numbers, and trashed, its entry in the trash when it is not kept; or skipped, and why none was cut, with the archive serial number of a PDF that holds one document; problems with an archive serial number.

### `document-suggest`

Say what documents' texts suggest they are: the correspondent and type by the rules and names in the labels' files and by the filed documents most like them, and the date the text gives as its own.

<small>reads only</small>

```text
document-suggest [--keep] <documents>...
```

| Argument         | What it is                               |
| ---------------- | ---------------------------------------- |
| `<documents>...` | the documents, whose text has been read. |

| Option   | What it does                                                                                                                                                                    |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--keep` | keep the suggestions on each document, as the inbox shows them; with Documents suggestions (CFG_DOCUMENTS_SUGGESTIONS) at apply, also set the sure ones in the fields it lacks. |

```bash
document-suggest /archive/documents/inbox/scan.pdf
document-suggest --keep /archive/documents/inbox/*
```

With `JSON_OUTPUT=1`: Each document: its path and suggested (correspondent, documentType and documentDate: value, by, score, sure, because; at), or the problem.

### `document-tags`

List the tags the documents in /archive/documents carry, the most used first.

<small>reads only</small>

```text
document-tags
```

```bash
document-tags
```

With `JSON_OUTPUT=1`: Each tag: name and how many documents carry it.

### `document-text`

Print what a document says: a PDF's or a Word file's own text, or what was read off a scan or a photographed page.

<small>reads only</small>

```text
document-text <document>
```

| Argument     | What it is         |
| ------------ | ------------------ |
| `<document>` | the document file. |

```bash
document-text '/archive/documents/2025/Kowhai Energy/bill.pdf'
document-text manual.pdf | grep -i filter
```

With `JSON_OUTPUT=1`: The text, as it was read.

### `document-types`

List the kinds of document there are: the files in /archive/documents/types, a name and other names each.

<small>reads only</small>

```text
document-types
```

```bash
document-types
```

With `JSON_OUTPUT=1`: Each type: slug, path, name, aliases and how many documents name it.

### `document-view`

Save a view of the library under a name, the household's or one's own (--mine), replacing the one of that name: what it narrows to, what it is sorted by and the fields it shows. Named alone, an existing view is pinned to one's own sidebar, unpinned or removed.

<small>changes things</small>

```text
document-view [--mine] [--inbox] [--correspondent=<string>] [--type=<string>] [--tag=<string>] [--from=<string>] [--to=<string>] [--words=<string>] [--field=<string>] [--sort=<string>] [--columns=<string>] [--pin] [--unpin] [--remove] <name>
```

| Argument | What it is                                                      |
| -------- | --------------------------------------------------------------- |
| `<name>` | the view's name, as the sidebar and the Documents page show it. |

| Option                     | What it does                                                                       |
| -------------------------- | ---------------------------------------------------------------------------------- |
| `--mine`                   | one's own view, in ~/.documents/views, rather than the household's.                |
| `--inbox`                  | of the inbox rather than the library.                                              |
| `--correspondent=<string>` | only those of this correspondent.                                                  |
| `--type=<string>`          | only those of this type.                                                           |
| `--tag=<string>`           | only those with this tag.                                                          |
| `--from=<string>`          | only those dated from this day or month, or today, today-30.                       |
| `--to=<string>`            | only those dated to this day or month, or today, today+30.                         |
| `--words=<string>`         | only those these words find.                                                       |
| `--field=<string>`         | a filter on a field, as documents --field takes it, again for each: due<=today+30. |
| `--sort=<string>`          | date or a field, and :asc or :desc: due:asc.                                       |
| `--columns=<string>`       | the fields its list shows, separated by commas: amount,due.                        |
| `--pin`                    | put it in one's own sidebar, under Documents.                                      |
| `--unpin`                  | take it out of one's own sidebar.                                                  |
| `--remove`                 | take the view away.                                                                |

```bash
document-view 'Due this month' --type Invoice --field 'due>=today' --field 'due<=today+30' --sort due:asc --columns amount,due --pin
document-view 'Insurance' --correspondent 'Kestrel Mutual' --mine
document-view 'Due this month' --unpin
```

With `JSON_OUTPUT=1`: The view as it is now.

### `document-views`

List the saved views of the library: one's own in ~/.documents/views, and the household's in /archive/documents/views that one's own do not shadow.

<small>reads only</small>

```text
document-views
```

```bash
document-views
```

With `JSON_OUTPUT=1`: Each view: slug, path, name, mine, filter, sort, columns, pinned (in one's own sidebar), and problem when its file has one.

### `documents`

List the documents in /archive/documents, those filed and those waiting in the inbox, by date or a field, narrowed by fields' values and found by words, or as a saved view shows them.

<small>reads only</small>

```text
documents [--inbox] [--filed] [--correspondent=<string>] [--type=<string>] [--tag=<string>] [--from=<string>] [--to=<string>] [--field=<string>] [--sort=<string>] [--view=<string>] [--limit=<number>] [--after=<string>] <words>
```

| Argument  | What it is                                                                                                       |
| --------- | ---------------------------------------------------------------------------------------------------------------- |
| `<words>` | words its title, file name or note holds, or its text is about, the best first; none to list by the flags alone. |

| Option                     | What it does                                                                                                                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--inbox`                  | only those waiting in the inbox, the oldest first.                                                                                                                                                |
| `--filed`                  | only those filed, without what waits in the inbox.                                                                                                                                                |
| `--correspondent=<string>` | only those of this correspondent, by name, a part of it or slug.                                                                                                                                  |
| `--type=<string>`          | only those of this type, by name, a part of it or slug: document-types lists them.                                                                                                                |
| `--tag=<string>`           | only those with this tag.                                                                                                                                                                         |
| `--from=<string>`          | only those dated on or after this day or month (YYYY-MM-DD, YYYY-MM)                                                                                                                              |
| `--to=<string>`            | only those dated on or before this day or month.                                                                                                                                                  |
| `--field=<string>`         | only those whose field compares so, again for each: due<2026-12-31, amount>=1000, paid=no; a date may be today, today+30 or today-7; a field alone, those that have it, !field those that do not. |
| `--sort=<string>`          | by date or a field's values, :asc or :desc (the default): due:asc.                                                                                                                                |
| `--view=<string>`          | as a saved view shows them, by its name or slug; the other flags narrow it further.                                                                                                               |
| `--limit=<number>`         | how many to list, 50 unless said.                                                                                                                                                                 |
| `--after=<string>`         | the next page, as the previous page answered it.                                                                                                                                                  |

```bash
documents --inbox
documents --correspondent "Kowhai Energy" --from 2025
documents electricity bill --type Invoice
documents 'home insurance renewal'
documents --field 'due>=today' --field 'due<=today+30' --sort due:asc
documents --view "Due this month"
```

With `JSON_OUTPUT=1`: documents (path, name, title, mimetype, inbox, correspondent, documentType, documentDate, tags, asn, note, fields, addedAt), next when there are more, and with --type and words, otherTypes: how many documents of other types the words find, and the best of them.

### `documents-repair`

Find the documents and folders that someone who is not signed in could read, by way of any share link, and close them, and keep the note, tags and fields of every document from whoever has a link to it; everyone with an account reads them as before.

<small>administrators only · reads only</small>

```text
documents-repair [--apply]
```

| Option    | What it does                                               |
| --------- | ---------------------------------------------------------- |
| `--apply` | Close and keep them (default is to say how many there are) |

```bash
documents-repair
documents-repair --apply
```

With `JSON_OUTPUT=1`: open: how many files and folders were open to everyone, told: how many documents did not keep their note, tags and fields, and applied: whether both are mended now.

## E

### `events-documents`

Home's events from the documents: those you can read that fall due or run out around a day, by their Due and Expires fields.

<small>reads only</small>

```text
events-documents [--today=<string>] [--days-ahead=<number>] [--days-past=<number>] [--limit=<number>]
```

| Option                  | What it does                                                          |
| ----------------------- | --------------------------------------------------------------------- |
| `--today=<string>`      | the day to look around, YYYY-MM-DD (default today in EiN's time zone) |
| `--days-ahead=<number>` | how many days ahead (default 30)                                      |
| `--days-past=<number>`  | how many days back (default 7)                                        |
| `--limit=<number>`      | how many at most, the nearest first (default 16)                      |

```bash
events-documents
events-documents --days-ahead 90
events --source documents
```

With `JSON_OUTPUT=1`: The documents in date order: title, with what happens and a bill’s amount, path, date (a month’s last day when only the month is known) and the route that draws it.

## S

### `search-paperwork`

Search the documents of /archive/documents by title, file name or note, by the words their text holds, and by what it is about.

<small>reads only</small>

```text
search-paperwork [--kinds] [-l <number>] <query>
```

| Argument  | What it is         |
| --------- | ------------------ |
| `<query>` | Search query text. |

| Option        | What it does                                                |
| ------------- | ----------------------------------------------------------- |
| `--kinds`     | print the content kinds this provider can return, and exit. |
| `-l <number>` | Max results per channel (default 10)                        |

```bash
search-paperwork 'home insurance renewal'
```

With `JSON_OUTPUT=1`: matching documents, one row per channel that found it (name, content, document), best first within each; a text that holds the query as words of its own is confident.
