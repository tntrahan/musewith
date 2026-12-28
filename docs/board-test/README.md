# Board test: one template of each type

Built 2026-12-28 from blank templates with the template maker's own engine, not from a start. All words are Lorem ipsum or the maker's default piece words. Each `.template.json` opens in the maker (File, Open template file) to see or change it.

All five pass the maker's checks and Jcink's post checks. Only a real board shows whether they convert right.

| File | Type | Where it goes |
| --- | --- | --- |
| `post.txt` | Post template | A reply in any topic. It already has its [dohtml] tags. |
| `faceclaims.txt` | Face claim list (member list) | Part 1 in Admin CP, Skins and Templates, HTML Templates, Member List Headers. Part 2 in Member List Row. Then open the board's member list. |
| `directory.txt` | Member directory (member list with Profile and Message buttons) | Same two spots as the face claims. Test one at a time, since both use the same two templates. |
| `guidebook.txt` | Guidebook (tabs) | A webpage in Admin CP, Webpage Maker. |
| `rules.txt` | Rules page | A webpage in Admin CP, Webpage Maker. |

Back up the skin's Member List Headers and Member List Row templates before pasting, and put them back after.

What to look for: the layout matches the maker's "See it as it will look", every member shows their own picture and name in the member lists, Profile and Message buttons go to that member, tabs switch, search and group buttons filter, and the "made with MuseWith" credit shows.
