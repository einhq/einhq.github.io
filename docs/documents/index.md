# Documents

The Documents module keeps the household's paperwork: invoices and reminders, receipts, letters,
insurance policies, payslips, warranties, manuals and contracts. What arrives goes into an inbox;
you say who sent it, what kind of document it is and its date, and file it into a library of
folders named after them. Every document's text is read, also from a scan or a photographed page,
so search finds it by what it says.

## Install it

Install it from **Settings → Modules**, or in EiN's terminal:

```bash
# in EiN's terminal, as the administrator
mod install documents
```

**Documents** is then in the sidebar, under **Browse**. It brings the [Media](../media/index.md)
module, which reads the documents' text and draws their first pages through the
[media service](../ems/index.md); the Archive is not needed. [Modules](../admin/modules.md) covers
installing and removing modules.

## Where documents are

Everything is under `/archive/documents`:

- `inbox/` holds what has arrived and is not filed yet.
- The library is the folders documents are filed into, `2025/Kestrel Mutual Insurance/` and the
  like.
- `correspondents/` and `types/` hold a YAML file for each correspondent and each type of document.

`/archive/documents` is marked unlisted, so the library's own views (the Media page, the map, On
this day, search's pictures) leave scans and photographed receipts out. It
[wants only renditions and text](../concepts/pipelines.md#which-processing-a-folder-wants): each
document gets its first page drawn and its text read, and no faces, dates or picture search.
Everyone signed in can read the folders and add to them; who may read or change a document is
its own [permissions](../admin/permissions.md), so a payslip can be kept to one person. Nobody who is
not signed in reads any of it, unless you [send them a link](#send-a-document-to-someone-without-an-account).

## Get documents into the inbox

- **Upload** on the Documents page, or drop files on the page.
- **Photos of one document**, in the Documents page's menu, for the pages of one paper
  photographed with a phone ([below](#photos-of-a-paper)).
- A scanner that saves to a network folder: point it at `/archive/documents/inbox` over
  [SFTP or WebDAV](../shell/ssh-sftp.md). A stack of letters scanned in one go is cut into its
  letters ([below](#a-stack-of-letters-in-one-scan)).
- Copy files there in the terminal, or in **Nodes**.

A PDF, a Word, OpenDocument, RTF or text file, or a picture of a page can be a document
([Supported files](../archive/file-types.md#documents)). Its text is read as soon as it arrives: a
PDF's own text, or what is read off a scanned page or a photograph.

## Photos of a paper

A receipt, a letter or a note from school photographed with a phone becomes a document as though
it had been scanned. EiN finds the page in the photo and cuts away the table around it, flattens it
when it was photographed at a slant, stands it up and levels it, and evens the light, so a shadow
or a lamp to one side goes and the paper turns white. Ink and stamps keep their colour.

- A photo put in the inbox by itself, by **Upload** or by a phone's backup to a share, becomes a
  document of its own, a PDF named after it: `IMG_4003.HEIC` becomes `IMG_4003.pdf`.
- The pages of one paper become one document. Pick **Photos of one document** in the page's menu
  and choose the photos in the order of the pages; or put the photos together in a folder of the
  inbox, as a scanning app saving to a share does. The folder's photos become one PDF named after
  the folder, its pages in the order of the photos' names, once no photo has come into it for a
  minute; a photo that comes later is added, and what you said about the document is kept.
- It takes a minute or two after the last photo, then the document waits in the inbox like any
  other, its text read and its correspondent, type and date suggested.
- The inbox lists the document and not its photos. They are kept, linked under the form, until the
  document is filed, and then go to your trash.
- A page that fills its photo is kept whole, only levelled. Where the writing does not show which
  way is up, as on a form of boxes, a receipt in columns or a handwritten note, the page keeps the
  way it was photographed; a page on a table as pale as itself is kept whole.

Only photos put in the inbox are made documents: the photos elsewhere in the archive are never
looked through for paperwork. This needs a [media service](../ems/index.md) from version 0.6.5;
with an older one each photo stays a document by itself, as it came.

## A stack of letters in one scan

A document scanner's feeder takes a stack of letters in one go and saves one PDF of them all. Put a
separator sheet between the letters, and EiN cuts the PDF into one document a letter when it lands in
the inbox:

- **A separator sheet** is a page with a barcode on it, `PATCHT` as Paperless-ngx prints its sheets:
  print one, or several to keep at hand, from any barcode generator as Code 128 or QR. Its text is
  [`CFG_DOCUMENTS_SEPARATOR_BARCODE`](../reference/settings.md#cfg_documents_separator_barcode)
  (**Separator barcode**).
- **Or a blank sheet**, with
  [`CFG_DOCUMENTS_SEPARATOR`](../reference/settings.md#cfg_documents_separator) (**Separator
  sheets**, under **Settings → System**) set to `blank`, or `both` for either. This suits a scanner
  that scans one side: scanning both sides, every one-sided page has a blank back, and each would
  part the letters. `off` leaves every scan whole.

The letters come into the inbox as `20251206_140517 (1 of 3).pdf` and so on, their pages copied as
they were scanned, separator sheets and blank pages left out, so the blank backs of a two-sided scan
go too. Each gets its text read and its correspondent, type and date suggested like any document.
The scan itself is kept, out of the lists, until the last of its letters is filed, and then goes to
your trash; the form of each letter links it.

An **archive serial number sticker**, a barcode `ASN` and a number such as `ASN00042`, on a letter's
page gives the letter that [archive serial number](#describe-and-file-a-document), on any PDF that
lands in the inbox, cut or not. A number another document has already is left off, and the
document's own is never replaced.

This needs a [media service](../ems/index.md) from version 0.6.5; with an older one a scan stays
whole. To cut a scan by hand, see [Change a document's pages](#change-a-documents-pages).

## Describe and file a document

Open **Documents** in the sidebar. **Inbox** lists what waits, the oldest first; pick one, and it
opens beside a form:

- **Title**: what it is called, if not its file name.
- **Correspondent**: who sent it, or whom it was sent to, such as `Thamesway Energy`. Type a name;
  one you have used before is offered, and a new one becomes a correspondent when you save.
- **Type**: what kind of document it is, `Invoice`, `Receipt` or `Policy`, picked or made the same
  way.
- **Date**: its own date, the one printed on it: `2025-09-04`, or `2025-09` when only the month is
  known.
- **Tags**: any words to group documents by, such as `house` or `car`.
- **Archive serial number**: the number on the paper copy, if you keep paper. **Next** takes the
  next free one, which you then write on the paper or put on it as a sticker.
- **Note**: anything worth remembering about it.
- Its [fields](#fields-of-a-document), such as **Amount**, **Due** and **Expires**: those offered for its
  type, and any it has.

**File** saves it and moves it into the library, and the next document in the inbox opens.
**Save** keeps it in the inbox for later.

### What EiN suggests

Once a document's text is read, soon after it arrives, EiN suggests its correspondent,
type, date and [fields' values](#fields-of-a-document), and fills them in on the form where the
document has none yet. Under each field it
says where the suggestion came from; check it, change what is wrong, and **File**. The inbox's list
shows the suggestions too.

- **Correspondent**: a correspondent whose name, or one of its other names, the text holds, such as
  the sender's in a letterhead; or a [rule](#correspondents-and-types) of its own that the text
  matches; or else the correspondent of the filed document most like this one.
- **Type**: a type's rule that the text matches, or else the type of the filed document most like
  this one. Suggestions get better as you file: the first bill from a sender is yours to describe,
  the next is suggested.
- **Date**: the date the text gives as its own: the one beside `Date`, `Bill date`, `Fakturadatum`
  or `Köpdatum`, the date alone on its line as a letter is dated, or a receipt's printed time. A due
  date, a period, a validity or a date of birth is never taken for it.

A suggestion EiN is not sure of says so: **check it**. With
[`CFG_DOCUMENTS_SUGGESTIONS`](../reference/settings.md#cfg_documents_suggestions) (**Documents
suggestions**, under **Settings → System**) set to `apply`, the sure ones are set on the document by
themselves as soon as its text is read, so the inbox shows them as the document's own.

A document is filed into the folders that
[`CFG_DOCUMENTS_PATH`](../reference/settings.md#cfg_documents_path) (**Where documents are filed**,
under **Settings → System**) names: `{year}/{correspondent}` unless you change it, so the Thamesway bill of
4 September 2025 goes to `/archive/documents/2025/Thamesway Energy/`. The parts are `{year}`,
`{month}`, `{correspondent}` and `{type}`; a part a document lacks is left out. A name already taken
in the folder gets a number, `bill (2).pdf`. Saving a filed document files it again, so it moves
when you change what names its folder.

## A searchable copy of a scan

A scanned letter or a photographed receipt is found by its text in EiN, but the file itself is a
picture: downloaded, its words cannot be selected or searched. So EiN also makes a searchable copy
of each scanned PDF, each document made of photos and each picture kept as a document, once the
document's text is read. The text read
off each page is laid invisibly over the words, where they stand.

- The copy is kept beside the original, as `searchable.pdf` under it. The original is never changed.
- The Documents page shows the copy, so its text can be selected and copied.
- **Searchable PDF**, beside **Download** under the form, downloads it.
- A PDF that has its own text, as one a company sends does, gets no copy.

The copy needs a [media service](../ems/index.md) that makes them, from version 0.6.5. An older
one makes none, and nothing else is different.

## Send a document to someone without an account

An invoice for the accountant or a contract for the other party can be sent as a link, which opens
that one document without signing in.

1. Open the document and choose **Access** in the bar above it; on a phone it is under **⋮**.
2. Under **Share with a link**, choose **Create link**, and click the address to copy it.
3. Paste it into a message to the person.

The link works for 30 days unless you change that, and **Delete link** turns it off at once. When it
stops working, how often it was opened and what address it starts with are as for an album's:
[Share something with a link](../guide/access.md#share-an-album-with-a-link).

The person sees the document and a **Download** button, which gives them the
[searchable copy](#a-searchable-copy-of-a-scan) when there is one. They see no other document, no
folder and no list, and nothing you wrote about the document but its title. Its note, tags, correspondent, type,
date and fields, and what EiN suggests for them, stay with those who have an account, for someone who knows EiN's
commands too. So does a comment made on it with `comment add` in the terminal.

- **The link follows the document** when it is filed or moved, and when
  [its pages are changed](#change-a-documents-pages): the same address then opens it as it is now.
- **Put together** with another, the document is opened by its link no more, as the link was for that
  document alone. Make a link to the new one. The parts of a document that is **Cut** are not opened by
  its link either.
- **A link to a photo** opens that photo alone, not the [document made of it](#photos-of-a-paper), which
  can have more pages than you shared. It stops working when the document is filed and the photo goes
  to the trash, and EiN says so. Make a link to the document instead.
- **When EiN says a link stopped working** after a change, you may not let it into the folder the
  document is in, or it was made in the terminal to open a page of its own. Make a new one, or ask someone who may.

## Change a document's pages

A page scanned upside down is turned, a blank one taken out, two scans of one contract put
together. **Pages**, in the bar above an open PDF, lays its pages out small under it, for whoever may
change the document:

- **Move** a page by dragging it. With the keyboard: Space on the page, the arrow keys, Space again.
- **Turn** it left or right, a quarter at a time.
- **Remove** it. It stays in the strip, faded, until you save, and can be kept after all.
- **Cut** with the scissors on a page, and a document of its own begins there.
- **Add pages** picks other documents, whose pages come after this one's, in the order you pick them;
  they become one document as soon as you say so.

The other changes wait for **Save**; **Undo** puts the strip back as the document is. The changed
document has the same name, place, permissions, [link](#send-a-document-to-someone-without-an-account) and description as before, and its text, first page
and [searchable copy](#a-searchable-copy-of-a-scan) are made again, which takes a little while.

The document as it was goes to your [trash](../guide/profile.md#the-trash), from where it can be restored,
beside the new one.
A scan in the inbox that you cut is kept instead, like
[a stack of letters](#a-stack-of-letters-in-one-scan), until the last of its parts is filed.

- **Put together**, the document is described as the first one is, and by the others where that one
  says nothing, with the tags of all. Only those who could read every one of them can read it.
- **Cut**, the first part keeps everything said about the document; the others get its correspondent,
  type, date and tags.
- The pages are copied as they are, not drawn anew. A PDF's bookmarks and what is typed into its form
  fields may not come along, and a digital signature no longer holds.

This is for PDFs, and needs a [media service](../ems/index.md) from version 0.6.8.

## Fields of a document

A document can carry fields of its own: what an invoice comes to and when it is due, when a policy
or a guarantee runs out, a reference number. A household starts with three:

| Field       | Kind  | Read beside, in its text                                                  |
| ----------- | ----- | ------------------------------------------------------------------------- |
| **Amount**  | money | `Total to pay`, `Amount due`, `Att betala`, `Premium`, `Totalt`, `Summa`… |
| **Due**     | date  | `Due date`, `Pay by`, `Förfallodatum`, `Betala senast`…                   |
| **Expires** | date  | `Valid until`, `Expires`, `Giltig till`, `Försäkringsperiod`…             |

Each field is a YAML file in `/archive/documents/fields/`, named by its slug (letters, digits and
underscores, such as `policy_number`), to edit like a correspondent's:

```yaml
name: Policy number
kind: text
types: [policy]
find: [Policy number, Försäkringsnummer]
```

- **kind** is `text`, `number`, `money` (an amount, and its currency when one is written, such as
  `713,00 kr` or `£96.40`), `date`, `yesno`, `document` (another document's path, such as the
  invoice a reminder is for) or `choice`, one of its `options`.
- **types** are the types of document it is offered for, by slug; every document when there are none.
- **currency** is a money field's currency when a value names none.
- **find** are the labels its value stands beside in a document's text, the most telling first.
  A new document is suggested the value it finds: on the label's line after it, or on the line
  below, as under a heading. An amount is the last on its line, a date the first, or the end of a
  period; a line about last year's value is passed by.

The form shows the fields offered for the document's type and those it has values of. Changing the
type offers that type's. A value left empty is taken away.

## What is due and what runs out

A document's **Due** and **Expires** are listed among [Home](../guide/home.md)'s **Events**, on
their day, with a bill's **Amount** beside its title; the entry opens the document. Home looks 30
days ahead and 7 days back, and shows each person only the documents they may read, those in the
inbox included once the field is set. A date that names only a month falls on its last day. A
dashboard's [**Coming up** card](../dashboard/index.md) shows them too, further ahead if you like;
its **Only from** keeps documents' titles and amounts off a screen on the wall.

Nothing is sent to a phone or an e-mail address. An entry stays until its date is 7 days past; a
bill paid early leaves it when you clear its **Due**.

## Saved views

A view keeps the library as you narrowed it under a name, to come back to: **Due this month**, the
invoices whose **Due** is from today to a month ahead, sorted by it, showing each one's **Amount**
and **Due**; **Insurance**, everything from the insurer. Narrow the library, then pick the bookmark
beside its filters, **Save as a view**:

- **Name**: what the sidebar and the page call it.
- **Sorted by**: the documents' own dates, or a field, either way.
- **Shows**: the fields shown under each document's title.
- **Mine alone, not the household's**: a view for yourself, in `~/.documents/views/`; otherwise
  everyone's, in `/archive/documents/views/`. One of yours shadows a household view of the same name.
- **In my sidebar**: the view as an entry of your own sidebar, under Documents. The pin beside a
  view puts it there or takes it out.

**Views** beside **Inbox** and **Library** lists by one. Its filter can say what the page has no
picker for, such as a field's value or a date counted from today; write it in the view's YAML file,
or with [`document-view`](commands.md#document-view). `today` is the date in
[EiN's time zone](../admin/configuration.md#change-the-time-zone):

```yaml
name: Due this month
filter: { type: invoice, fields: ['due>=today', 'due<=today+30'] }
sort: { by: due, dir: asc }
columns: [amount, due]
```

On a [dashboard](../dashboard/index.md), the **Documents** card lists a view, read again every few
minutes, so a view of what falls due follows the days.

## Find a document

**Library** lists what has been filed, the newest first by each document's own date, and those
without a date after them. Narrow it with the correspondent, type and tag beside the filter. Words in
**Filter documents…** find documents by the words their text holds, such as an invoice number or a
phrase copied off the paper, first; then by their title, file name or note, and by what their text
is about: `home insurance renewal` finds the insurer's letter whatever its words. The search in the top
bar finds documents the same three ways, among the photos: a document whose text is close to what you
asked comes before them, so `dishwasher error code` puts the dishwasher's manual first, while one
that is only loosely about it stays behind the photos that match.

## Ask about a document

With the [Assistant](../assistant/index.md) installed, ask in the chat instead: "When does the home
insurance expire?", "What did we pay for electricity in October?", "The dishwasher shows E2, what does the
manual say?", or, with a document open, "What is the serial number?". The assistant finds the paper by
what it says, in the inbox too, reads its text, and links the document it answered from under its answer,
to check it against. It lists documents as well: "Which warranties run out next year?" goes by the
**Expires** of those that have one, so what you filled in when filing is what it can count on. When it
answers from that list without opening a paper, it links those whose **Amount** it states or adds up, and
those whose dates it gives.

- It reads what EiN read off the paper. Handwriting and a faint receipt may be misread, and then so is
  the answer: open the link when it matters.
- An amount in its answer that is in none of what it read, nor a sum or a difference of amounts there, is
  not shown to you straight away: it is told so and reads on, or says that no paper has it. This makes a
  guess rare, not impossible, so the linked document is still the one to trust.
- It sees only documents you may read yourself.
- On the model EiN runs itself, nothing leaves your machine. With a
  [hosted provider's](../assistant/language-model.md#what-a-provider-receives), the text of each paper it
  opens to answer you is sent to the provider, which the chat says above the question box.

## Correspondents and types

Each correspondent is a file in `/archive/documents/correspondents/`, named after it
(`thamesway-energy.yaml`), and each type one in `/archive/documents/types/`:

```yaml
name: Thamesway Energy
aliases:
  - Thamesway Energy Ltd
```

`name` is what EiN shows. `aliases` are other names for it: giving a document one of them names
the same correspondent, and the text of a new document holding one suggests it. Edit the file to
rename one; its documents keep it, since they name the file.

A `match` rule says which texts are its, as in Paperless-ngx, ignoring case. A rule is sure, and
comes before a name in the text and before what the filed documents suggest:

```yaml
name: Thamesway Energy
match:
  any: thamesway tw-88
```

| Rule                      | A text is the label's when it holds                                |
| ------------------------- | ------------------------------------------------------------------ |
| `any: thamesway tw-88`    | any one of the words                                               |
| `all: energy bill`        | every one of the words                                             |
| `exact: Thamesway Energy` | the words as written, together                                     |
| `regex: TW-\d{8}`         | what the regular expression matches                                |
| `fuzzy: Thamesway Energy` | the words nearly as written, as a scan's text may misread a letter |

A rule a file gets wrong is left out, and `correspondents` and `document-types` say what is wrong
with it.

## Documents from an earlier version

Up to version 0.2.5 of the module, a document could also be read by someone who had opened any share
link, an album's say, and knew EiN's commands. The update closes the documents to them by itself, once, within
minutes of the start; with thousands of them it takes some minutes more. Everyone with
an account reads what they read before. It also keeps the note, tags and fields of the documents there are from
whoever has a link to them. A link to a folder of documents goes on opening what is in it. In EiN's terminal, as the administrator, `documents-repair` says how many files and
folders are still open that way and how many documents do not keep what you wrote about them, and
`documents-repair --apply` closes and keeps them. Run it after restoring a backup or a document from the trash from
before the update, or after moving in files from elsewhere that anyone may read. Filing a document closes it too.

What is [mounted](../concepts/files.md#mounts-parts-of-the-tree-kept-elsewhere) in the documents folder is closed too, except where EiN cannot do it:
a mount that is read-only, or a host folder or an SFTP server, which keeps no access lists, so that closing
it would close it to everyone with an account too. The rest is closed all the same, and `documents-repair --apply`
says how much is left and the first of it, and after four tries the
[**Status** page](../admin/monitoring.md) says so too. Change the permissions where
the files are, or leave it be with `repairs skip documents/others`. Version 0.2.6 did close such files, to
everyone with an account as well: if they can no longer read a document in a host folder or on an SFTP server, give
it back its permissions there.

A document's link also showed the comments on it, and so did any other link where everyone else may read the
document. [`comments-repair --apply`](../admin/permissions.md#comments)
closes those there are. The files in a folder that was moved in among the documents told what you wrote about them to
whoever had a link; EiN closes those by itself after the update to 0.3.19.

## From the terminal

The [Documents commands](commands.md) do the same from EiN's terminal: `documents` lists what
is filed and what waits, or with `--filed` or `--inbox` either alone, `document-set` describes a document, `document-file` files it, `document-show`
says what is known about one, `document-text` prints what one says, `document-suggest` says what its text suggests,
`document-fields` and `document-field` list and define fields, `document-views` and
`document-view` list, save and pin views, `document-scan` makes photos of a paper a document, `document-split` cuts a scan of several
letters into them, `document-pages` turns, removes and reorders pages, `document-merge` makes one
document of several, `document-searchable` makes a scan's searchable copy, and
`correspondents`, `document-types` and `document-tags` list what there is.

```bash
documents --inbox
document-set /archive/documents/inbox/scan.pdf --correspondent 'Thamesway Energy' --type Invoice --date 2025-09-04
document-file /archive/documents/inbox/scan.pdf
documents --correspondent 'Thamesway Energy' --from 2025
documents 'home insurance renewal'
document-text '/archive/documents/2025/Kestrel Mutual Insurance/policy.pdf'
document-scan /archive/documents/inbox/IMG_4001.HEIC /archive/documents/inbox/IMG_4002.HEIC --to '/archive/documents/inbox/Housing association notice.pdf'
document-split /archive/documents/inbox/scan.pdf --at 3,5
document-pages /archive/documents/inbox/scan.pdf --rotate 2:90 --delete 3 --order 4,1,2
document-merge contract-1.pdf contract-2.pdf -o contract.pdf
document-set /archive/documents/inbox/bill.pdf --field 'amount=713,00 kr' --field due=2025-09-30
documents --field 'due>=today' --field 'due<=today+30' --sort due:asc
document-view 'Due this month' --type Invoice --field 'due>=today' --field 'due<=today+30' --sort due:asc --columns amount,due --pin
```
