const universitiesData = {
    usa: {
    "Harvard University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Cambridge, Massachusetts",
      sıralama: "Dünya 4.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
    },
      resim: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAJQBBQMBIgACEQEDEQH/xAAbAAABBQEBAAAAAAAAAAAAAAAFAAIEBgcDAf/EAFEQAAIBAwMCAwMIBAgKCAcAAAECAwAEEQUSIQYxE0FRFCJhBxUjMnGBkaEWscHRCEJDUlOT0vAXJDM0YnKSosLxJjZEVHOCsuElNWODlKOz/8QAGQEAAwEBAQAAAAAAAAAAAAAAAQIDAAQF/8QAKREAAwACAgAGAQQDAQAAAAAAAAECAxESIQQTFDFBUSIyM1JhI3GBQv/aAAwDAQACEQMRAD8A1SaGF7d4igdX7586yjqvpb5ulkmtWfuWRSSSR5j7RRKD5RAGYXETc/VKfqola9S6drMeZ7hYn5GxmwwrpmcmN70RdRfRmdvf3UBJE0m0d13cVzleGRSxjIdmzx2xRPX7O3inabTpRLbNwSD9U/Gg1d8drZyXtdHMDvjtSxT68IqggyvRXpFLFYx4a8p2K8xWAeV5inYpYrGPK8xXte4o6AN20sU7FegVtGGYpba6Ba92jHNb+gnPbxmlirRp3Tck3R+pawZlAi2lUCZ3ANzz5VW9oxj0qePLN7lfA1w59zmRXmK6Fa821YQZilin7aWK2gbG4pU/FLFEAzFLFdNtLFYwwCliuuK8xWDoZtpbafilisYZtpV0xSrG6PaXp6+uaVKpaHFkgHng96bTqWK2jbGGlTiKWKJhtKnYpYrAG4pV7ivcVjDcUqdtNLFEw3ApYp2K9xTIAzFe4p2K9A4rGG4x3r3hcMw4HJx5inKM+XFGOmdGXWdTit3cpF9aRjwFUfGkukpbY0rk9I0R5LXT9OstPtoTFBdxXC+GQMERxFznPfNZZq0cUepTpCnhqMe4Ow4zWzXqaBNJbmW6QNaCUJmPOPETYcHHoazLrLSo7S/9qspo5rS4A2lG5VgoBBGOMnJFcHhKStv7OrxC/FFb20top+D50gtemcQzaKW2nhafGimVQ5wp86DZkc0jZlLKpIHc+lebaOSLZ29rJCkrbpCCTjy9KEuqZJVW257mhNNjNJHHFLbXTApBaYQaiKWO9toota22nxW5ml998cZ9aGqgPen7CSMY9MUrlsaa17nOcI0jsvA8hXPFdmjI4rzZ8KbiK+zltpV22UqzUtg5EevaMfozqX9F+a/vp36L6ge0Q/Ff31xPxONHYsFgSlRwdL6l/RD/AGl/fXC40G8t3RZIyd4JGxd3b7K3qsZvIsFfca9A+BqeNIuu/s84H/gmvfmq5H8hcH/7DUfV4/sHkWD8fCliiHzXcf0E/wDUNSGlXB/kJv6k1vV4/s3kWD8UsUR+abn+gm/qWpfNNzk/QT9v6Bq3q4N6ewcBXtWTRekbnVFmbNxCYyAQbduaIp8nV86hhO2D/wDQaj6uAeRZSeKXHrV5/wAG9+f+0n+oaiXT3Q8mn6tFcXWoRGJVZZFKjdgjt72R3xQfjISD6ezNQVzxz9lGvb7L2BY/Y0MkY4cjFX7WNPEGoOlm1hJF4YIEywk5w3bgcdqiizm8QKYtI2Fsf5KHtuQD/dLn7qk/GS/govDUihWljM7K8lrPJGecKpGR8KvnSdhZ2fiOltLHO0DP4ch4YDsasPT9q81tI13PDAVA8NbYxqO3OcfGgscusBUmZbN5zEoL5TJyrFgTnnkKPvqOXxLtaKxg4vYaZ2fVtJVhHsliQuoVQGJJHIzWW6vO1wkodVRVu5UG30U8VoAutXWeFlFttVkTdlMqpkVTg54AQs33VBFvdezq7abpjSlfEZTDF9cqSfPvkD8ajitRSpj5MbpaM5cJwUHfy8682jFa5rGg21vZ20tpFZvK8qrKkkUW0KVOePtxQdNNLlA2naOAdu4+DFx9XPn5Zb8K7/XT9HJ6SvszrbgZrtb273EojjGTznzArStH0mO4u4o57LTYEK++Y44SwPhqfQ/xiw+6umpaFc2GtRy6SLYweFtMWwKGJ9dq1vXJ/Bl4Rp9s6dOdGaXFp8bX0XtM78sz9h8BRW16T0q2klZLbcso5RjlR9gqMt9rygD5utOP9N/7NO+dNfHHzZa/1sn9iuF5qb3s6lEpaHal0dpF5GcWscMm3Cui42/vrP8AqDpG50tJLhHV7ZVznHIOcfhVr1rqrVdNthNcadakFtoHjOOfvSqprnWFxrFoIJLWOHnO5Z2bj0xiq4c9S+2Jkwy10iuBa9xivN/wH+1S3kfzf9qvR9Th+zj8jJ9Hpx3NehOM+VNEpz3T7mr0yNg52H/z1vU4fsHp8n0IgZr2nJcIqYaME5Jzu+ylUr8bCrqtDrw169jVYOudMeNDLpsyykDeqCJlU/BtwyPjim3PXmmxwO1vp5eYY2pM8UannnLAnHHPaqFp2k3gjtIJ4Wkdoo2L7MhiwznNVXVLTVo7q6HtLCFHb3VAwAO47V47pL3PTnG63r4NrXrnSGiBNjNkjnb4JGft3UG1XqGyvNdsryO3KWcQCyqwByMnJAXPrWadEaPqWsTIkd34UCxsV3eg7dhUbqme90TXGsRPHMYhguU47A/D1rK0xnjaN3+d+lMFvFXHli3l/s0xdc6WM5jCsFCg+KbaTafh2zn7qyfRprqXS7e6uF3SShnG1ioABxwM1F1ebXrfVJ4IYvo49oXcSf4oP86jVcVtizDp6Rs41bpbIHipyfO3lH/DXvzt0vjPix4HfEMv9msd0a71U+0y6moS3iReQxUbmYKMncfWumrXuotZW9zpSh1eQqx3Ejtn1HqK3Lrkby3y4/JrUet9MvJKjK8YjOA728gD/EcV0+eOmcfRzIDjgm3lxny/i1idpd9RTXUEbQKVeRQcD1OP51WCWaSUXUVod00KyEKJix931GfWgr5LaNWNw9MuUfWE8LPHDFZ99rFYpB/xfGuydZ3ZUfR2hOdvEcn76ovTfT8mtdP3l5rEeLgTNHHFvCAoFU5JyfMmhNn0urajagTvhp4wOP8ATFJWZIrOCqT69jVx1ddj60VqDn+ik5/Og128+tak8sEcKs65crGccfb5ny+yh0cQvNSubRb5W2tMvh+ICeC3GK8+S3pqGLXp2uD40fsbDa3bO5Oft7/jT1alpMSYdS6+iZc6bLA4WcwKxHAeMD8K8WxYKM+zf1Y5oD17pMF78pkdgkR9mitUcxxjn+OSB6ZwKH2Ji1qePSJdNiSFtyw+EmDCfUHz7c0yW9sVrWtl5ttLuGj3Q+FsP82MYNMayMcjRt7MHT3Svhrwc81J+SHRFj6clTULb3vaSQGPYf8AOshOnXWqdQXixLKwe+kV2BPugyH9lI6WtjzDbaNXSwbni3I8/ohSWxdiFUW5J7ZjHJqlNdWltcNoo04GyEwjdefEY9t2f5378UM/R3ULPX/ZoknZbe8Cq+48qH/dRv8AFfkDHPNvRp02l3SRbpREVHk8dQmsGxwlsfXMIqT8s9nFadEq9qrI8l3CrlSeRyf1gVQzPFoYWwW08UyQxtcPKzZk3AH7hz+VFJt6QvSWy5xaZOZMQRwbgO6R84+41HnvLjQdRtXvYRImfEAIZVJHbkZ+FDujNDa36/tgi3JsJ7fxQsrtwrx7gDz5Go3y62y6fqukRWjPHG1u7FBI3J3Dn8KGw8e0XhPlDYji0hwO/wBK39mnf4QfW0hz/wCO39msus3v1j0yO3lRopLeBiWkTOTwe5z5U3Wem76PWbtF1CQASkbVdwB8Bg0LpQtsMQ8jaRpd71rb3iBLqyiKocgC7Zef9mjEMnTLRK0mpWaOVG5RfggH0zkZrKeo9AuNA6TXVGnuGkV0BhmJP1jjOajaTdzTWEEzmX6RN2FYYHJGOfsozXL2Fpcfc124l6VhA8TUrfDMFG2538n1xnA+Jpyw9Lt21CyPw9qT99YrqGratZ388C2krqjYD88j8Kk6RqV9eCc3VvJEsQByB3yceYo8lvRnjaW2bEbPpk8e22f/AOTH++uclv0pHLHE2oWe+X6g8ZDmsj1e/vrOGCS2t5JllJXJHYjHovxrnoGpXuo6lFa3VvLDG4Pvhc8/etLeWYTbModLaNl+a+nNob2iAgnAKujfqFKs+9hFwWaC5cRBiFyAR+ylXm14+d9MPEF3UNvN1WupLqEXscbxbEInDbURV7bcd1ofqlzmC7lBOdrN+NTPm2bMojeNmjVnZckEKO/lQnVVYadOVX62EwT5kgVe7daVHoYoiU+LLj8nMAVmVRwkCjGO35Gs76zMt51lfrGpZmlKqq/af3elal8n8BjF05THvKuQCf2Vl6sbrrWaQEkmVm4PPY1SP0tkrW8mg7bxa9Dp1pa6dK0YNrg/4wsYVjn1+6imvXDT63fzI+9HuHKv33LuODn0xiufskyziMJmY4AGRuJPYY785rgUxw+4Hyxj+/lU82SqSTRbBiiKdSydZI8mkahDFMolkkt/dMioSgcs2C3wApXCyxaPYW88waZZJGceKrkcIBkrx5GowtXeNSVA3Eou4gZbGf1U2SF4Qnixld67lx5jt+uh5v8Aj4B8qfN5p9kvRyE1WyMkm1FnQkk8DB7mmaRHqEF5qc9/IfCltplTMiYLM64Axz2zXK3jM0yxxoWbk/ln9ldXtZFVnaB/dwSQOBQjI5lpIOXFN2m32WnR4s9Hy7YYpw0zHw5JCinkc5z5Yz8cfGq/YyLBfWtxIpkSKVJCFxyAwJ/VRu1jDdExL4MM43uxWVxgDeee/lgYFROkrd59ajjjfB8N2wUBzx+FZrblICelbYM0u0tNP1ebUhPPI0glOw20acyFjncJD23enNXT5OAPnG6+txAOT8T/AO1eaVqmn6q5gspxJKYWkBMK8ALnnj4ivfkxVzd37yHe/hplhwCST5VZzSyTyZzTUvDfFFd6lF3J8qN+2n7/AB4raEgp3GM1PmbXpIpFj0m3t3lBEssFttkkB75OfP4YrksS3Xyua+siqRHarjd8FU/to9pFpPcy5urCJIPDZg6nnhQR5/GncNttMRZVPFNBT5P1caKRL9bxSMemKyXp9Z5nvRArsW1Ccrt4Od3etX+TeNYunEVM4EjdznzrLuhyJplR+Ukv3z9hap2v8coties1lsWTWgwlfRbeS8H1bs2/0gPrntn44oPbi5TUUS6VllMoLb+WyT8aLSaxbp1GNHNohU3iW+/x+RuYDOM1CuoUg6nu0j3bfa+xJI7jtS5sblJt7G8NkVOklosHyx/9T7fjP/xC3/XQeH50WGNbjRre82DEb3EBZgPTgjI+2jPyy/8AUpO/F7b9v9aoOqXdtpUkMWyDBtkk+kuAhxt9CfhV6ltrTOWbUx2tj+mfbW6rjn1FJFnl3E7025G3Ax8MDFVv+EGB84aM5HBikH51cobOK066sDGWy1mhI3ZHJc8fvqp/whB7+jMO5Eg/VQxLSaHy1yqWlroomg+zX97ZI1yImhgjG14dxLISePuNXTVblLnUrm4iJVJpMqSADioOk6dp8FvaXotYVl8JJN/h9iVBNEOo4pLbUIwGtxFJAkieFGFPPfNL4hVx2P4WpVaXudOtoF/wbXH+LtBh0fBbdnkHdnb598ZqjdOX+pLZ2Fpp+ZEaN2CLbpLyJJO5bnsRV96mhYfJnfK1tJCPDDjxG3F+3vZx2PkKyHTkvEkS4treeTYwIMcTMPiOBVMbakjkW6NT6oz8/XTg/WKsQPXaPKuFpJcrp2qCzG+fwUKBkD5IkUnj7M1AiOYY5GDqHXdtZSDXWOM5ymS2OQPKuNW1fLR6LxqsXHfwEDLeXHS1q2ooI50vJQV8LZ7u1SDgeXHepFtczhllgs42ViMg4BwD2Hx+FD42aJw8qGTwxgAnjNevNLLa/TSnep3GTHK+gxXJ4x1dbaIVj449LsmX17MZSVhkRc4/yeQeBzk9/wBlKg8D3km7wtrc5ZJWwFJ/m/bilUPKk5dFgt9UtLnR7ox2hWUW2TJ4ahjk88iqnePaX1vE9xLLD4hSTC87sN2GO3lya73eoPaj2WIExlVRXjXarA8gZoPe28/iPIBkRSjL/dkk/DlQPt+Fdiustcq/4LFcF0aP02sUejXkyEkZZgzAE8D/AFTWU6Avj9TTYBIG7gHjnAq09K67cR2V1YtIkglRydxACbuwBJqsdNbxe3qh1ypOWGG3ZPbIPI4rph6hosrdXsuUzwf4RIXZ0+huE/k3H1I8/WzjuBUCe4SFlTcQ0mdrd+cdqG3N9ZuZpntts7MQJdzgcjBIBOD9tQpbyRgtvIQzrnYMc8d+ePjihdPJpEozVj3r5Cs13P40KDO0SeJz/EJwuc0Vu5recWwglkk2QBWMh7Nk7sfCqbDdFtkEYMsrlX2r5j1z5DtU+weT5wKx7RBGcbt/B9e9SrHSXRsOVq+Rb+m5I7fVBPKPo4IZpGOM8CM54FG9Q1rSdT6duk0lZPEVoVk3xsvBJ7Z79qrNvcCMy740lWaB4XTcVO11wcEc5wfzpRT28FlLa2losKyspdvFdyducYyT61XHcrG0/c7cmK6yzS9iyyxsvRFoogimA3ORJKUEYJY7gPM9uK59ByBNbeXjbFbSPnOMkYrpq0R/Q+wLWni/RK5YsVEJK/WwfremKgdKWOr3M876JLFEyrtkMhHKt5Dg+lZfqQf/ABR58nN77VqMrKjqV09yP8a8QfVUdto9BVr+TAfS6gT32x/8VQYem+prGF2heyiJjKExpGDt8xnFEfkwXA1EnuGjXP2Z/fV2+WWTmUqcNd/QC05nb5UurXRSWjt8DAzg+EmK86D1vqG91V7bVIGS3WykILWpj94BMDP3nj4fCo9poD67151YUu3tjFcR/UUndlF9CKOSdBTKpzrspwcECNvw+tmnba30T4zWtsPfJ7x07HxyZWzWTfJ179zYAAnddE8fbWudCIIun0XvtmcZPng4zWO9EaZd31hGLPIYMzbs7Qg9Sf3VK9qJOjGk8thy5t7+T5QonSAmL53iLO1nn3RIP4237ec1P1Nj+lV0CP8AtXn9tFZdDuYNLhgW6kN5K4UStLIFwTzgc8/dQL5vubHUkS7B8QyA7t24Nz3z5/rpc9NpdB8NKmn2WX5Zf+pAI8ry3P8AvVS/lLivGvbQw2nir83pybPxcHacjOD+FXb5YgG6HA7Zu7bJ9PfFcP0JvwSRrzLg+avx/vV0NtNNLZypS57eiYdw6w0VmBDNYx54x/O/Oqn/AAhRiLQ2HcvIPyFH7HRrnR+pdLN1qHtfjMygkHKbfLkn1oF/CGA9i0Rj5TS8j/VFLje+Q+RLc6KLqmvvp+n6XbCFpBJp8UnGP5v/ALVb+obW4tLmzW4KYls45FxyU78flQDpjRdZ1W6t4p9DtrhYLYJG0gjbCgccM3p8KsfUsGtJLbvrkYTEfhwbAnZe4937aXPX46G8LOsmzprNuB8nmqlLbwswFyzkEv294ccD76z7ptop7C3hluEgPjzDL8A/5P8AfWjSwq3Q2qosMyhoGJMhJ348193gffWWdKNHcXFvbSvOvhPJMrQsq5yqgg5Vv5v51sTXDsXNLd6Rf9UtBZm3UTmRZLaNwx5HI8qdpAh9omE/MZt5A3IB+rXPUbpbn2YKHAgt1h3SHcWxnk4A/VUJr+OyctOhO9Cp8gQ3xrkq/wA9o7X+ODVe5YlFhL0/fLYrMrRXEMjiVgeMMOMUGi8M+5HuJZN2RnA/dQzRr0yJLa2hkdjgyM7jBI7cDyGai399eWNtGyYcyMASfdz8PsqOSsl1o4ZzVE6QZ1iC2u5Fn8RklcnxGVsB+3kP78mlQS9nnV0mu4vZpJEA2NKpGB6DypUix38nM6TY29ll8YPeRPGBIR9Cu08ADJ/Kod1doYhbxyEsh5D8qfj/AH9KmalqEUzeFbq2/fhwV+sD+fb/AJ1FuUtBMhjsLpLgL7kKvgMRkgkEEkcc4NdELaW0U6JFtI1vp084sYRaLGymV3A5J4IH8Y1x6Cit5ZmWVvD8Z1jZzyB3Ofz/ACqPqrzHSvGltk8J1wZURRtbjzHNdej4ZyNocJIS0kUbx71YBCc+o/510UlwGm+PsTb3TJ0SW5nQyRWyl5Ji6njcBkj0Oarl3qTGRMsrOOQw7Y9KMW8d1NZXbX10UAQLlY9gQk9m45HHYVD+b9NmnZVDSMq5Yr8Bzz9uf3Vo4ol7+4NmmlMSRwYwBuYkdz3/AA+FTrHakxLSkPkKIkHf+/rXK6bOyO0t3ggWNV23ADBm5LMCeAM/iCR506W68MuyvbTP4xLqN3u/E84/AfhVbSaDD0y6aW8E0dxvkUtBFu5Iw53KMZ8iAfyqc1oi6ebsgAiXwioIYds5yKq2lWE40XUL6JG2rHGphK7t++VRnaPTB/v3O2Lyr0sjtGsLPdu2Eg8LOEA7VDy5UNnbjy5HkSZadft0Ghafm18Tw4kxIMARHAGfj6Vx6Y15NAFwGt2k8XbyCBjGaf1fGy2VmZbV3KIAJQcJH9X6wwOT9/agt3MbXSbaZG2MxmZ/ot5YLgL5eRrSm60h6qVje0XL9O0lSRGtWJZSAcgdx3qb8mqbba+PrKP1VndheXUnUENo1zGYmlX3Gs8bgZWGM7f5oA/PzrTPk+ULa6gFGALogD4YFW40si2yLqPKalaKDa63fab1j1S9nGjeJegMWBP1VAxRQ9ZasuWaFXJ7Btxx9lVnVbiWPU9WeGO5bOpXO72fvxwKdZ3Vx85+HjVAC+c5AUfSKuMZ9PyJp6in8irJC0nJrHQ7H9HI3buXdiPvoL8mmn2ml9KWQupIUuJQZJUeRRgknHn5DFWPRBt0y53cDx5sfZuNZpohuv0f0mTx5iHsomZnPGSPI1ktShW909dbNW8exZlYXFuXXsxkXIFDuoUs7qxVllgeaFgyYkGe/NUhHuCcC45PAy4p15aXj6Tey+KzKsePd9cjjsaze12gTPF7TDPyw5ToZnAzturY/wD7BQybrjUDkeAq481cg4/CjXylqB0fbqOMXtn38vpUrJhc6l48ubzUlGThRFkd37e/9n4CjU18MMVKX5LZoWla7NrXUGlieMILeRiuGznOP3UM/hEjOkaNj/vMg/3ab8nj3M2GvJbqYpe2ex7iMKVBibdjk9z3+NSP4QQ/+B6S57LdtkDz92liXO02G6VOWkV7o3ra0tryOMW0it4OMgccAc9xRzqfqK21oQCOFlMW4lmAG7O3n8qzS3u/Zdalit4bGEJcyQhxbNnbu2jkA1a9NUz6TqEspjaaB7YKY0ZMBw+7uBnkD8KXKqa/ofBeNUvsslsgk6S1LbFMc27gtIdwPB+r6Cso6NREmF3Ix2xExlFHJyhP6gfwrVdEbxOnr4FrksYHB8Qjwx7p4TnP5VjukXbWljIWjVwLiJdrMV4aOUHkfZWxJOdM2Vub5I0K6QWsVtLKhVLlWZDnPAJFdtJPT9xJcfpJPM0AUGCGFWyTk5JI9MfnXt04vOl9FmUCIqsoHJfGH8ic5qq+2TQGaUAF4geSSN6/h8P75rkU8cocl1cLZIMdnBqc76fPItuXOzMexnQDIBz28hRG4a8MqRQbWWIDeoThcfCgVnEbm49qvdkZkiP0aksR2IPl2x8fLmvdRnaxtN0V5KJpDnaPIH1Oe376XLHK+jlbCslpaRyGSa7naWUbnAfAB/XmlVQvNUnIieO7LFly25AMH8f79/OlR9Pl/kJ0Tb6RobiR4XYOOFKk/YB6+gqNNJLb3DCSSR/D2DJyccH3c+Xen6lem7kTxNglgjWFig90hQAvn6eneoqCR2bMsYIkGWc9/L8O9dMzpdlen8B3V7gSW9vYLHFG2Fdw7gHBzgD4/CpvT9nsszIkjxESN7mfeRfL4jzqt3amGUXGnyc7SxlU5YZ78EkD7qtHR2gWl9pct3dvJI/hAgFuEZ3C55PJxk0uSNrSYZ629EG4kDXMihmlhQHxYwSwY+RI/Hmgl3IPa7k2rlosIPdGOPQ/jWi9RdL6db6dHLBcGaWS4OZJOcKFGFxu7Z5qg3djdLDetGI38KfGIVIwQg7c8Dn9dNEqXpjcXU8tA+C6naYwPmSItjD5Oz7KPaWIYhK9zGkshG5Iol3Efb9oor0b0s76rp8uoLDC3tW6WCRgGAAzjj1xTjqNokgi8YF+5bb5/bWz1x0g4FPuzlpmrSIm21hmtF3AHDlBnn0opJLcTErLLJNxgB2LFfxp9s9o2nSSeOgaS6VfEyAVxG52/YTj8qhjWrZoreMwYMJO6Rz9clsjJHp2qFPa6OlZpVaZb+slUeACLhsDgqfou/Y/Hiq1rk/h6XpsabGDxTHa1w0f8qo8qJazqT6kscly04YfyQOYe7cjk+99tDtZOYtHhCMVNu3ItI5gCZ17lwcevHpnyq2Hu9k8r/xI90eUzdTac8e0K8+3/PGbI3Snt59u37q1PoEY066IA5uW/UKyLpJy+taS5jkBaTJ3aXBHjiU8lVyPu9fjWv8ASEkNpo4E1xEryuZCu4edXr9xEF+2/wDhivUJR31AzG1/+YX7D2jdziXHkDxXLSpbddftnzphLMowC+45uPs9fzolr8F3YXN5BHcXHvXV3Lm2CsG3SBlJyRzhv11w0+e9bVrcNc6iRlP5KMD/AC+O+70/LnvVF7E37m4aRldGuSSeJZyP9o1R4Gto/kn0gahcLbQPaWytOylguW44HNXqyMEeny2z3MSu5kGd/bcT8az7qK1a2+SXTrKfaskSWkTlT/GV8Hn7QaC9jW/doqdxL09b38KjqBGjdxvl8FwAM9sfDvWq6ALU9AxpZXK3MCqQJ1QqHO/k4PNYXPpUVxOIGklwq79w759K2voSDd8m8MAP89QWP+nWa6JY7qmtkj5Tz/0QQnsL6z//ALJWMGOx8Rzizy05U5nkHO9v9H41tvXdv85dMyW9rLE0sc0E2A45Ecis35A1i5kctuxPlrngrpkBx9Iee3P20yKls+TFYI5LgWpgA9p0/d4UrNx4T4zuA+H7aJ/whB/0WsWHldH/ANJqF8mCmdr7KvGElsXJktI4BgRtn6o59Ph5UW+XG2OodFNJavHJ7LOJZVDDO3BGfuyKXXbGXsjH5MfpFMAzg+2sQUlVeN49aumjZOla8DJI3+ZsA8yvxmQcBe339/uqkblHUj7kgybk+80TnzX0q7aKFOj9QBRBxHasfDhaPP0rDnd37/maF/pYcT/NB7pqYSaddRCaVmELAwvwkYwe3PJNY/01NLDrcMcT4VrgAjaGyRnHf0yfxrXenNSFnp1wr3rSKobFoi8p/pbsZ5+J8qzey+btMlMrYmm8XxFfaDhs9hny4rlnIpnRbLSV9lsv7q+uo41MocR/URlAAHn2qp6hIkVxcfOHix+InuYPB7/tq3DULCfQbW4Yxrem4cPH2KrxjP76D6lLpkypHdR73AbaVJAXz8qinq+ymSsdxtdEeyv4ZtLVZGjluBAq7UUAE+nx+NNh0i19kZrwo+W94Rvwvw+J+FSului9Qu9Mtb+KWNUuU4IYFlUhwRt9eB8OaHRXbe0mMRNHtBZC/wBZ/Xy/Xn4Vrx1LfFnFptEZtIl1C5lOnWRS3iwijZyfjSqRBoup6qntC34hyezSMmfswe1KjyXzQp01zS4jPvs2Efiz7cPxlc5H2HA+6oVrpBljMrIwLOdxUj3Ru4PPrVr+e+n7+9soYLaAmNneSON2GcK2OScdyKHNf2Pze1tFZrvjCgyiUlgSQCdvY+vlVb5paOjJUv2K3PDJaFFitpNsikldvPc+Q/bVusLWC66Um064nSykmFucPGzj3CWIwPuoLNcrI6lJtxCn64PI9AK72l7LJPGkS7wn1sngAgdvSkq6S2CGltP5DVtbQafotvYw3Mc7LK8sjxRGNecY4PPlQWwkVbW+lkbCm+ck4z7oYD9lGFliBIkZVwcHJ7UC0x430TbI2HeVy/wPiH91FXvdM6W5SUoMxaZZjql9ZfVLN4vEkk8MQzCRiY3CjPh47lfOqzf2xhuwkKtJIQA+eO3HFWGS4iWM4YByCVDcjOOKj5j8XcHHiuOXABx8OanWdtknMrpHNdDS90VIfnC1hnF0ZHjuUkxtCYGGjRuCT2OO1N1HTykVjbWDpczhDHKLdWILluMbgCfwrvKjAsvtrjAyFUBeftqGqwNcjddXuVOThiNx9aM5m1poGpT2iyXNubW0ggknnSZ1E0ljLCVMLEebdifgPga5a6jmfR41EWVtoyQ00iHmQHsvftQ9W2I3tM7lWYmN8/VH9+Kle22cbKwZWCg5J58sZ58xST4h43tLY2SlUKR/RniNqlgT7OY4zkPHdu+R4bk4yecFsfdWv9LiFdLsLZ4Y2kaLe5IGVHl9tV/onp/Tre0fUdTt7dAq4jSWNRsX+dj4/GuOhFtV1C+1WIJHavOYbNdo98cDI9ORXZjyOvzZH3XEoXWkaLrdxFNFEuZbogTStHgb1xjBHBFRdFjhfW7J0WwIaRR7l6xPM5PA3c9v2VrydJWJvpry88C9lkbKi4twwj4HA/AVKj6f06KVZI9M05WQ5RltACCDkfmTVeaSFcsm3V3YaLo63moRxrGrYYnYuCT5liB+f51mHUVy7/JrLaysySw3UGFK4KjxMkfiTV16g6TGvWc1ne6g6rId52oOD3qEehPE0A6JLqcr25nExlZQZMg570PM/oDhtPRjttqU8V37QZGdgu3LYzW2dBfTfJ5AWXdvd2YAZz9ITQNvkltAwYanP2590Va9H0iXR9EXSILndAoYb2X3uSTR5r6OfFhyJ7Y3WJrDU+jdQvNPiQp4bhWUKeVODypI7g/86xNJGeSPasHF5tOdR2/yp5wX/KtV6a6G/R834ttTkkS8GSjxjCNgjIx8Dj7hUyz6K0e1gVDp1jNIGDmR42yz5zu79881uaOnj12VX5KF8e4v0kjiZQ1kcLdifP0b5yAxx+3vzVg+VuGB+gNbEduFliCHKqM43DnjyozbaHaWMcyadbW1mZgA7QqQWwCB+AJ/Gh40a2XU5E1M+0W1wmxo3J2kHvnntxWV9m49GAzSD9IVKtktcZ/y6r32etXrp9WbTNfTxNxNvD/2uOUe7ckcBf79qtnV/S2n6Vdx6hYWEKwOuJAqD3GHY/Zj9VVeKW3t5JY7LANwuJAh4Kg7v1jP21y5fEtNy5Hxx2nsO9KJI1tc2yXlnE0inahI8XOe+MZ2+VZLeywyalLBK6uqkqnhEJ7+cYO7GOfM+tXuK68JGNrdSLKRh3ilKkfbioEdsI5pZZUhIbnO1csAeOfWo48jn4HyrnW0N0nSPZtCkFxJZiYz+7bQ3MUrbdowxZXOOeOar1/FLNkwkk7gSWO3Hwx51bIlgMhldE3PwHLHJFR73TrOVxKhSPjGV4OQfX086KyfnvQXC46InQkl1aX2k3E81rDZpdR+I02pwJsQOd3uNIG+7FENRtUa4eZFLphk3JzkZzxx6elBen7a3aFprid2MUsgSPJGPf8ArfaeKPiSJ0bYSwyMgVs+Tb0g4oXEq+n6pcWEtwqXSxIxGAwPlmlR544m7QsP/JSozlnRvTx/Ip6qm7eiJGzjDFBjuOai6TI8ZuSGJKbVQtztznNKlXTPcHIWDp6NZ7e+eTJMaDbg4xzitGt+gdFtbYeCbsNIpLsZuT+VKlUmWj4Kn1XoVpZaXfSRNMWRSV3SUB6SsYptGSZy+9pXzzSpUk/tP/YMn6yxpp8Q94M4OMdx+6vV0yNAxSaUZxke6f1ilSqC9xdsbDotvJIVeSUhW4+r/ZosdBhW2c+03BCgAKdmP/TSpUH7Als4x6JaG1Vn3uDnKMFKnB+yoh0PTJZiHtBjgYWR1GO/YGvaVczuk+mdGHuuy13NxJfafJa3LboZE2Mo93I48xzTtPZ7WBLe3dkhgGY0zkDv60qVU51r3PZjHH0SvnO9z/nD162pX2D/AI1JXtKjzr7K+VH0c11W+LDNw/410Op3qjIuXz91e0qXnX2B4o+hfO9+T/nL/lTzq18oB9oY59QKVKm519g8nH/Eb87X3/eD+Ar352vv+8N+A/dXlKjzr7G8nH/E9Gq339OfwFNOo3bHeZiSuccD0PwpUqPOvsDxR9HG9vZ76Ce0nf6ObKMV4OCPKgz6HYpH4IjO0jnmvKVSu6e9sllxwoekRbfRbCINHHDhVJOCxP664tYQZPBAK8gHHn8KVKpy22eJtnJ7OEKsaggeRzyK6JodvsZ/HuOEY4LDHn8KVKunG3yKIDfJxoNrrb3/ALbLcZhlAUo4HGM88fCtKselNIsZPooHYkcl3J/LtSpV20l5gs+xP+bbHt7Fbn7YlP7KVKlR4z9B0j//2Q==",
      açıklama: "Harvard, dünyanın en prestijli üniversitelerinden biridir. Akademik mükemmeliyet ve geniş araştırma imkânlarıyla tanınır."
    },
    "Stanford University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "California",
      sıralama: "Dünya 2.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
    },
      açıklama: "Stanford, yenilikçi ruhu ve Silikon Vadisi’ne yakınlığıyla öne çıkar. Mühendislik, işletme ve bilgisayar bilimlerinde güçlüdür."
    },
    "Massachusetts Institute of Technology (MIT)": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Massachusetts",
      sıralama: "Dünya 3.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "MIT, dünyanın en saygın teknik üniversitelerinden biridir. Mühendislik, bilgisayar bilimi, yapay zeka ve fizik gibi alanlarda çığır açan araştırmalara imza atar. Girişimcilik ekosistemiyle tanınan MIT, öğrencilerine yenilikçi düşünmeyi ve dünyayı dönüştürmeyi öğretir."
    },
    "California Institute of Technology (Caltech)": {
    ülke: "Amerika Birleşik Devletleri",
    şehir: "Pasadena, California",
    sıralama: "Dünya 7.",
    burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
    açıklama: "Caltech, bilim ve mühendislikte araştırma odaklı bir üniversitedir. Küçük ama etkili yapısıyla Nobel ödüllü araştırmacılar yetiştirir."
    },
    "University of California, Berkeley": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Berkeley, California",
      sıralama: "Dünya 9.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "UC Berkeley, kamu üniversiteleri arasında liderdir. Bilim, teknoloji ve sosyal bilimlerde öncü araştırmalar yapar."
    },
    "Princeton University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Princeton, New Jersey",
      sıralama: "Dünya 6.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "Princeton, akademik mükemmeliyet ve araştırma kalitesiyle tanınır. Özellikle matematik ve fizik alanlarında öne çıkar."
    },
    "Yale University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "New Haven, Connecticut",
      sıralama: "Dünya 10.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "Yale, sosyal bilimler, sanat ve hukuk alanlarında prestijlidir. Güçlü mezun ağıyla küresel etkisi büyüktür."
    },
    "Columbia University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "New York City, New York",
      sıralama: "Dünya 17.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "Columbia, New York’un kalbinde yer alır. Gazetecilik, tıp ve uluslararası ilişkilerde güçlü bir üniversitedir."
    },
    "University of Chicago": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Chicago, Illinois",
      sıralama: "Dünya 13.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "Chicago Üniversitesi, ekonomi ve sosyal bilimlerde derin akademik çalışmalarıyla tanınır. Nobel ödüllü birçok mezunu vardır."
    },
    "University of Pennsylvania (UPenn)": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Philadelphia, Pennsylvania",
      sıralama: "Dünya 16.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "UPenn, iş dünyası ve girişimcilik alanında güçlüdür. Wharton İşletme Okulu dünyaca ünlüdür."
    },
    "Cornell University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Ithaca, New York",
      sıralama: "Dünya 20.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "Cornell, geniş fakülte yapısıyla hem mühendislik hem de sosyal bilimlerde kaliteli eğitim sunar."
    },
    "University of California, Los Angeles (UCLA)": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Los Angeles, California",
      sıralama: "Dünya 18.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "UCLA, kültürel çeşitliliği ve akademik başarısıyla öne çıkar. Film, sanat ve tıp programlarıyla tanınır."
    },
    "Johns Hopkins University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Baltimore, Maryland",
      sıralama: "Dünya 15.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "Johns Hopkins, tıp ve sağlık bilimleri alanında dünyanın önde gelen üniversitelerindendir."
    },
    "New York University (NYU)": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "New York City, New York",
      sıralama: "Dünya 27.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "NYU, sanat, medya ve işletme alanlarında güçlüdür. Manhattan merkezli kampüsüyle öğrencilerine küresel bir ortam sunar."
    },
    "Duke University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Durham, North Carolina",
      sıralama: "Dünya 26.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "Duke, tıp, mühendislik ve hukuk alanlarında güçlü bir akademik yapıya sahiptir. Modern kampüsüyle öne çıkar."
    },
    "University of Michigan": {
    ülke: "Amerika Birleşik Devletleri",
    şehir: "Ann Arbor, Michigan",
    sıralama: "Dünya 23.",
    burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
    açıklama: "Michigan Üniversitesi, mühendislik, işletme ve tıp alanlarında öncüdür. Araştırma bütçesiyle ABD’nin en güçlü devlet üniversitelerindendir."
    },
    "Northwestern University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Evanston, Illinois",
      sıralama: "Dünya 28.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "Northwestern, gazetecilik, iletişim ve ekonomi alanlarında mükemmelliğiyle tanınır. Chicago’ya yakınlığı avantaj sağlar."
    },
    "Brown University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Providence, Rhode Island",
      sıralama: "Dünya 64.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "Brown, özgür akademik sistem ve öğrenci merkezli eğitim anlayışıyla öne çıkar. Liberal sanatlar alanında güçlüdür."
    },
    "Rice University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Houston, Texas",
      sıralama: "Dünya 119.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "Rice Üniversitesi, küçük sınıflar ve güçlü mühendislik programlarıyla tanınır. NASA’ya yakın konumuyla araştırmalarda aktiftir."
    },
    "Vanderbilt University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Nashville, Tennessee",
      sıralama: "Dünya 92.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "Vanderbilt, tıp ve eğitim alanlarında güçlü bir geçmişe sahiptir. Kampüsüyle ABD’nin en güzel üniversitelerinden biridir."
    },
    "University of California, San Diego (UCSD)": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "San Diego, California",
      sıralama: "Dünya 34.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "UCSD, biyoteknoloji, deniz bilimi ve mühendislik alanlarında önde gelen araştırma üniversitelerindendir."
    },
    "Carnegie Mellon University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Pittsburgh, Pennsylvania",
      sıralama: "Dünya 24.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "Carnegie Mellon, bilgisayar bilimi, robotik ve yapay zeka alanlarında küresel bir liderdir."
    },
    "Georgia Institute of Technology (Georgia Tech)": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Atlanta, Georgia",
      sıralama: "Dünya 36.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "Georgia Tech, mühendislik ve teknoloji eğitimiyle tanınır. Uygulamalı araştırma odaklı bir devlet üniversitesidir."
    },
    "University of Washington": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Seattle, Washington",
      sıralama: "Dünya 25.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "UW, bilgisayar bilimi, biyoteknoloji ve tıp alanlarında önemli araştırmalar yürütür. Microsoft ve Amazon’la yakın iş birlikleri vardır."
    },
    "University of Southern California (USC)": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Los Angeles, California",
      sıralama: "Dünya 74.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "USC, film, medya ve mühendislik alanlarında güçlüdür. Hollywood’a yakın konumuyla yaratıcı sektörlerde etkilidir."
    },
    "Boston University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Boston, Massachusetts",
      sıralama: "Dünya 78.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "Boston Üniversitesi, uluslararası öğrencilere açık yapısıyla bilinir. İşletme, mühendislik ve sosyal bilimlerde kalitelidir."
    },
    "University of Wisconsin–Madison": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Madison, Wisconsin",
      sıralama: "Dünya 63.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "UW-Madison, tarım, biyoloji ve mühendislik alanlarında ABD’nin en iyi devlet üniversitelerindendir."
    },
    "University of Texas at Austin": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Austin, Texas",
      sıralama: "Dünya 52.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "UT Austin, mühendislik ve işletme alanlarında güçlüdür. Austin’in teknoloji ekosistemiyle yakın çalışır."
    },
    "Emory University": {
      ülke: "Amerika Birleşik Devletleri",
      şehir: "Atlanta, Georgia",
      sıralama: "Dünya 106.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "Emory, tıp ve biyoloji alanlarında araştırmalarıyla tanınır. Güçlü akademik kadrosu ve kampüs yaşamıyla dikkat çeker."
    }
  },
  uk: {
    "University of Oxford": {
      ülke: "Birleşik Krallık",
      şehir: "Oxford",
      sıralama: "Dünya 1.",
      burs: {
      "üniversite_bursları": "Üniversitenin sunduğu ihtiyaca dayalı ve/veya merit (başarıya dayalı) burslar; lisansüstü öğrenciler için research/teaching assistant, fellowship ve departmental funding yaygındır.",
      "devlet_bursları": "ABD federal bursları (Pell vb.) genellikle uluslararası öğrencilere açık değildir; Fulbright gibi dış programlar ve ülke bazlı burslar mümkündür.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir. Kabul için genelde İngilizce yeterlilik (TOEFL/IELTS), akademik transkript ve referanslar gereklidir.",
      "ekstra_notlar": "Finansman paketleri üniversiteye, bölüme ve programa göre büyük farklılık gösterir; araştırma asistanlıkları önemli bir destek kaynağıdır."
},
      açıklama: "Oxford, dünyanın en eski İngilizce eğitim veren üniversitesidir. Akademik geçmişi ve burs imkânlarıyla bilinir."
    },
    "University of Cambridge": {
      ülke: "Birleşik Krallık",
      şehir: "Cambridge",
      sıralama: "Dünya 5.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Cambridge, bilim, sanat ve mühendislik alanlarında önde gelen araştırma merkezlerinden biridir."
    },
    "Imperial College London": {
      ülke: "Birleşik Krallık",
      şehir: "Londra, İngiltere",
      sıralama: "Dünya 8.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Imperial, mühendislik, tıp ve doğa bilimlerinde uzmanlaşmıştır. Yenilikçi araştırmalarıyla öne çıkar."
    },
    "London School of Economics (LSE)": {
      ülke: "Birleşik Krallık",
      şehir: "Londra, İngiltere",
      sıralama: "Dünya 46.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "LSE, ekonomi, siyaset ve sosyal bilimlerde dünyanın önde gelen kurumlarından biridir."
    },
    "University of Edinburgh": {
      ülke: "Birleşik Krallık",
      şehir: "Edinburgh, İskoçya",
      sıralama: "Dünya 30.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Edinburgh Üniversitesi, tıp, felsefe ve bilgisayar bilimlerinde köklü bir geçmişe sahiptir."
    },
    "University of Manchester": {
      ülke: "Birleşik Krallık",
      şehir: "Manchester, İngiltere",
      sıralama: "Dünya 51.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Manchester, mühendislik ve kimya alanlarında öncüdür. Alan Turing’in de görev yaptığı bir üniversitedir."
    },
    "King’s College London": {
      ülke: "Birleşik Krallık",
      şehir: "Londra, İngiltere",
      sıralama: "Dünya 38.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "King’s College, hukuk, sağlık bilimleri ve beşeri bilimlerde güçlüdür. Londra’nın merkezinde yer alır."
    },
    "University of Bristol": {
      ülke: "Birleşik Krallık",
      şehir: "Bristol, İngiltere",
      sıralama: "Dünya 81.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Bristol, mühendislik, ekonomi ve sosyal bilimlerde yenilikçi yaklaşımlarıyla tanınır."
    },
    "University of Warwick": {
      ülke: "Birleşik Krallık",
      şehir: "Coventry, İngiltere",
      sıralama: "Dünya 106.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Warwick, işletme ve ekonomi bölümleriyle güçlüdür. Sanat ve kültür alanında da etkin bir kampüs yaşamı vardır."
    },
    "University of Glasgow": {
      ülke: "Birleşik Krallık",
      şehir: "Glasgow, İskoçya",
      sıralama: "Dünya 87.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Glasgow, tıp ve mühendislikte önemli bir araştırma merkezidir. 1451’de kurulmuştur."
    },
    "University of Leeds": {
      ülke: "Birleşik Krallık",
      şehir: "Leeds, İngiltere",
      sıralama: "Dünya 129.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Leeds, işletme ve mühendislik alanlarında güçlüdür. Endüstriyle iş birliğiyle öne çıkar."
    },
    "University of Birmingham": {
      ülke: "Birleşik Krallık",
      şehir: "Birmingham, İngiltere",
      sıralama: "Dünya 101.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Birmingham, fen bilimleri ve sosyal bilimlerde güçlü araştırma odaklı bir üniversitedir."
    },
    "University of Nottingham": {
      ülke: "Birleşik Krallık",
      şehir: "Nottingham, İngiltere",
      sıralama: "Dünya 130.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Nottingham, mühendislik ve hukukta güçlüdür. Asya’da kampüsleriyle uluslararası bir yapıya sahiptir."
    },
    "University of Southampton": {
      ülke: "Birleşik Krallık",
      şehir: "Southampton, İngiltere",
      sıralama: "Dünya 97.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Southampton, denizcilik ve elektronik mühendisliğinde öncüdür."
    },
    "University of York": {
      ülke: "Birleşik Krallık",
      şehir: "York, İngiltere",
      sıralama: "Dünya 147.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "York, sosyal bilimler ve biyoloji alanında tanınır. Modern kampüsüyle bilinir."
    },
    "University of St Andrews": {
      ülke: "Birleşik Krallık",
      şehir: "St Andrews, İskoçya",
      sıralama: "Dünya 193.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "St Andrews, İskoçya’nın en eski üniversitesidir. Beşeri bilimler ve siyaset alanında öne çıkar."
    },
    "Durham University": {
      ülke: "Birleşik Krallık",
      şehir: "Durham, İngiltere",
      sıralama: "Dünya 174.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Durham, mimari kampüsü ve yüksek akademik seviyesiyle tanınır. Özellikle hukuk ve tarih bölümleri güçlüdür."
    },
    "University of Exeter": {
      ülke: "Birleşik Krallık",
      şehir: "Exeter, İngiltere",
      sıralama: "Dünya 177.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Exeter, çevre bilimleri ve ekonomi bölümleriyle öne çıkar. Kampüsü doğayla iç içedir."
    },
    "University of Liverpool": {
      ülke: "Birleşik Krallık",
      şehir: "Liverpool, İngiltere",
      sıralama: "Dünya 168.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Liverpool, mühendislik ve sağlık bilimlerinde güçlüdür. Kültürel çeşitliliğiyle bilinir."
    },
    "University of Sheffield": {
      ülke: "Birleşik Krallık",
      şehir: "Sheffield, İngiltere",
      sıralama: "Dünya 105.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Sheffield, mühendislik ve şehir planlama bölümlerinde öncüdür. Öğrenci memnuniyeti yüksek bir okuldur."
    },
    "University of Reading": {
      ülke: "Birleşik Krallık",
      şehir: "Reading, İngiltere",
      sıralama: "Dünya 201-250",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Reading, tarım, meteoroloji ve işletme alanlarında öne çıkar."
    },
    "University of Aberdeen": {
      ülke: "Birleşik Krallık",
      şehir: "Aberdeen, İskoçya",
      sıralama: "Dünya 201-250.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Aberdeen, tıp ve enerji mühendisliği araştırmalarıyla bilinir."
    },
    "University of Dundee": {
      ülke: "Birleşik Krallık",
      şehir: "Dundee, İskoçya",
      sıralama: "Dünya 301-350.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Dundee, biyoteknoloji ve tasarım alanında güçlüdür. Modern bir eğitim anlayışına sahiptir."
    },
    "University of Bath": {
      ülke: "Birleşik Krallık",
      şehir: "Bath, İngiltere",
      sıralama: "Dünya 251-300.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Bath, mühendislik ve işletme programlarıyla tanınır. Kampüsü modern ve yenilikçidir."
    },
    "University of Surrey": {
      ülke: "Birleşik Krallık",
      şehir: "Guildford, İngiltere",
      sıralama: "Dünya 251-300.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Surrey, havacılık ve uzay mühendisliğiyle bilinir. Endüstri bağlantıları güçlüdür."
    },
    "Queen’s University Belfast": {
      ülke: "Birleşik Krallık",
      şehir: "Belfast, Kuzey İrlanda",
      sıralama: "Dünya 201-250.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Queen’s University, mühendislik ve tıp alanında güçlüdür. Tarihi kampüsüyle dikkat çeker."
    },
    "Lancaster University": {
      ülke: "Birleşik Krallık",
      şehir: "Lancaster, İngiltere",
      sıralama: "Dünya 155.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Lancaster, işletme ve psikoloji alanlarında öne çıkar. İngiltere’nin en yüksek öğrenci memnuniyetine sahip üniversitelerindendir."
    },
    "University of Leicester": {
      ülke: "Birleşik Krallık",
      şehir: "Leicester, İngiltere",
      sıralama: "Dünya 201-250.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Leicester, uzay bilimi ve genetik araştırmalarda güçlüdür. DNA parmak izi teknolojisinin geliştirildiği yerdir."
    },
    "University of Kent": {
      ülke: "Birleşik Krallık",
      şehir: "Canterbury, İngiltere",
      sıralama: "Dünya 401-500.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Kent, sosyal bilimler ve hukuk alanlarında saygın bir üniversitedir."
    }
  },
  germany: {
    "Technical University of Munich": {
      ülke: "Almanya",
      şehir: "Münih",
      sıralama: "Dünya 30.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "TUM, mühendislik ve teknoloji alanlarında Almanya’nın en saygın üniversitelerindendir."
    },
    "Heidelberg University": {
      ülke: "Almanya",
      şehir: "Heidelberg",
      sıralama: "Dünya 47.",
      burs: {
      "üniversite_bursları": "University scholarship (merit & college bursları), araştırma fonları ve bazı tam burs programları (örn. Clarendon - Oxford) sunulur.",
      "devlet_bursları": "Chevening ve Commonwealth gibi Birleşik Krallık hükümeti destekli burslar uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce yeterlilik ve program bazlı akademik şartlar aranır.",
      "ekstra_notlar": "College bazlı destekler ve departman fellowships sıklıkla kullanılır; başvuru süreleri programlara göre değişir."
},
      açıklama: "Heidelberg, Almanya’nın en eski üniversitesidir. Tıp ve doğa bilimlerinde öncüdür."
    },
    "Humboldt University of Berlin": {
      ülke: "Almanya",
      şehir: "Berlin",
      sıralama: "Dünya 87.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Humboldt, beşeri bilimler ve sosyal bilimlerde öne çıkar ve Berlin’in kültürel merkezine yakınlığı avantaj sağlar."
    },
    "University of Bonn": {
      ülke: "Almanya",
      şehir: "Bonn",
      sıralama: "Dünya 91.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Bonn Üniversitesi, matematik ve temel bilimler alanlarında tanınmıştır."
    },
    "RWTH Aachen University": {
      ülke: "Almanya",
      şehir: "Aachen",
      sıralama: "Dünya 90.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "RWTH Aachen, mühendislik ve teknolojide Almanya’nın önde gelen üniversitelerindendir."
    },
    "University of Tübingen": {
      ülke: "Almanya",
      şehir: "Tübingen",
      sıralama: "Dünya 95.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Tübingen Üniversitesi, tıp ve biyoloji alanlarında güçlü bir akademik gelenek taşır."
    },
    "Free University of Berlin": {
      ülke: "Almanya",
      şehir: "Berlin",
      sıralama: "Dünya 102.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Freie Universität Berlin, disiplinlerarası araştırmalarıyla bilinir."
    },
    "University of Göttingen": {
      ülke: "Almanya",
      şehir: "Göttingen",
      sıralama: "Dünya 111.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Göttingen Üniversitesi, matematik, fizik ve beşeri bilimlerde güçlü bir itibar sahibidir."
    },
    "University of Hamburg": {
      ülke: "Almanya",
      şehir: "Hamburg",
      sıralama: "Dünya 136.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Hamburg Üniversitesi geniş program yelpazesi ile dikkat çeker."
    },
    "University of Freiburg": {
      ülke: "Almanya",
      şehir: "Freiburg",
      sıralama: "Dünya 128.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Freiburg Üniversitesi, çevre bilimleri ve biyoloji programlarıyla ön plandadır."
    },
    "Technical University of Berlin (TU Berlin)": {
      ülke: "Almanya",
      şehir: "Berlin",
      sıralama: "Dünya 136.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "TU Berlin, mühendislik ve teknoloji disiplinlerinde aktif araştırmalarıyla tanınır."
    },
    "University of Cologne": {
      ülke: "Almanya",
      şehir: "Köln",
      sıralama: "Dünya 160.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Köln Üniversitesi, hukuk ve ekonomi alanlarında güçlüdür."
    },
    "Karlsruhe Institute of Technology (KIT)": {
      ülke: "Almanya",
      şehir: "Karlsruhe",
      sıralama: "Dünya 140.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "KIT, mühendislik ve doğa bilimlerinde Almanya’nın öne çıkan üniversitelerinden biridir."
    },
    "TU Dresden": {
      ülke: "Almanya",
      şehir: "Dresden",
      sıralama: "Dünya 161.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Dresden Teknik Üniversitesi, mimarlık, malzeme ve makine mühendisliğinde güçlüdür."
    },
    "University of Würzburg": {
      ülke: "Almanya",
      şehir: "Würzburg",
      sıralama: "Dünya 175.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Würzburg Üniversitesi, tıp araştırmalarıyla tanınır."
    },
    "University of Münster": {
      ülke: "Almanya",
      şehir: "Münster",
      sıralama: "Dünya 193.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Münster Üniversitesi, sosyal bilimler ve beşeri bilimlerde saygın bir kurumdur."
    },
    "Friedrich Schiller University Jena": {
      ülke: "Almanya",
      şehir: "Jena",
      sıralama: "Dünya 201–250.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Jena Üniversitesi, optik, fizik ve biyoloji alanlarında araştırma odaklıdır."
    },
    "Goethe University Frankfurt": {
      ülke: "Almanya",
      şehir: "Frankfurt",
      sıralama: "Dünya 201–250.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Goethe Üniversitesi, finans, işletme ve sosyoloji alanlarında güçlüdür."
    },
    "University of Erlangen–Nurnberg": {
      ülke: "Almanya",
      şehir: "Erlangen / Nurnberg",
      sıralama: "Dünya 193.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "FAU (Erlangen-Nürnberg), mühendislik, bilgisayar bilimi ve sağlık bilimlerinde etkilidir."
    },
    "University of Mannheim": {
      ülke: "Almanya",
      şehir: "Mannheim",
      sıralama: "Dünya 187.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Mannheim Üniversitesi, ekonomi ve iş dünyası alanlarında dikkat çeker."
    },
    "University of Potsdam": {
      ülke: "Almanya",
      şehir: "Potsdam",
      sıralama: "Dünya 201–250.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Potsdam Üniversitesi, çevre bilimleri ve beşeri programlarla bilinir."
    },
    "Technical University of Darmstadt": {
      ülke: "Almanya",
      şehir: "Darmstadt",
      sıralama: "Dünya 251–300.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Darmstadt Teknik Üniversitesi, enerji sistemleri ve makine mühendisliği ile öne çıkar."
    },
    "Ruhr University Bochum": {
      ülke: "Almanya",
      şehir: "Bochum",
      sıralama: "Dünya 251–300.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Bochum Üniversitesi, tıp ve mühendislik alanlarında dengeli bir eğitim sunar."
    },
    "Ulm University": {
      ülke: "Almanya",
      şehir: "Ulm",
      sıralama: "Dünya 193.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Ulm Üniversitesi, biyoteknoloji ve mühendislik alanlarında uzmanlaşmış bir kurumdur."
    },
    "University of Bremen": {
      ülke: "Almanya",
      şehir: "Bremen",
      sıralama: "Dünya 301–350.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Bremen Üniversitesi, deniz bilimleri ve yenilikçi araştırmalarıyla bilinir."
    },
    "University of Bayreuth": {
      ülke: "Almanya",
      şehir: "Bayreuth",
      sıralama: "Dünya 351-400.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Bayreuth Üniversitesi, çevresel bilimler ve biyoloji programlarıyla dikkat çeker."
    },
    "University of Hohenheim": {
      ülke: "Almanya",
      şehir: "Stuttgart / Hohenheim",
      sıralama: "Dünya 251-300.",
      burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
      açıklama: "Hohenheim Üniversitesi, tarım ve biyocuk programlarıyla tanınır."
    }
  },
  ca: {
     "University of Toronto": {
    ülke: "Kanada",
    şehir: "Toronto, Ontario",
    sıralama: "Dünya 21.",
    burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
    açıklama: "Kanada'nın en büyük ve en prestijli araştırma üniversitelerinden biridir. Tıp, mühendislik, yapay zeka, işletme ve beşeri bilimler alanlarında dünya çapında üne sahiptir."
  },
  "McGill University": {
    ülke: "Kanada",
    şehir: "Montréal, Québec",
    sıralama: "Dünya 49.",
    burs: {
      "üniversite_bursları": "Üniversite içi performans bursları ve bölüm destekleri; lisansüstü için araştırma asistanlığı imkânları.",
      "devlet_bursları": "DAAD ve Deutschlandstipendium gibi Alman devlet/vakıf destekleri uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – birçok program uluslararası öğrencilere açıktır; Almanca veya İngilizce yeterliliği gerekebilir.",
      "ekstra_notlar": "Almanya'da eğitim genelde düşük maliyetli; araştırma projeleri ve vakıf bursları önemli destek sağlar."
},
    açıklama: "Kanada'nın en tanınmış üniversitelerinden biri olup tıp, hukuk, mühendislik ve temel bilimlerde güçlüdür. Uluslararası öğrenci oranı yüksektir."
  },
  "University of British Columbia": {
    ülke: "Kanada",
    şehir: "Vancouver, British Columbia",
    sıralama: "Dünya 41.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Çevre bilimi, mühendislik, orman bilimleri ve sosyal bilimlerde öne çıkan büyük bir araştırma üniversitesidir."
  },
  "University of Waterloo": {
    ülke: "Kanada",
    şehir: "Waterloo, Ontario",
    sıralama: "Dünya 158.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Bilgisayar bilimi ve mühendislik programlarıyla ünlüdür. Dünyanın en büyük co-op sistemlerinden birine sahiptir."
  },
  "University of Alberta": {
    ülke: "Kanada",
    şehir: "Edmonton, Alberta",
    sıralama: "Dünya 109.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Enerji araştırmaları, mühendislik, tıp ve tarım bilimlerinde dünya standartlarında bir kurumdur."
  },
  "McMaster University": {
    ülke: "Kanada",
    şehir: "Hamilton, Ontario",
    sıralama: "Dünya 103.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Özellikle tıp ve sağlık bilimleri alanındaki yenilikçi eğitim modeliyle tanınır."
  },
  "Université de Montréal": {
    ülke: "Kanada",
    şehir: "Montréal, Québec",
    sıralama: "Dünya 111.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Fransızca eğitim veren büyük bir araştırma üniversitesi. Biyomedikal araştırmalar, mühendislik ve sosyal bilimlerde güçlüdür."
  },
  "University of Calgary": {
    ülke: "Kanada",
    şehir: "Calgary, Alberta",
    sıralama: "Dünya 201-250.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Enerji, mühendislik ve uygulamalı bilimler alanlarında uzmanlaşmıştır."
  },
  "Queen's University": {
    ülke: "Kanada",
    şehir: "Kingston, Ontario",
    sıralama: "Dünya 251-300.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Kanada'nın köklü üniversitelerinden biri. İşletme, hukuk ve mühendislik alanlarında güçlüdür."
  },
  "Western University": {
    ülke: "Kanada",
    şehir: "London, Ontario",
    sıralama: "Dünya 201-250.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "İşletme (Ivey), sosyal bilimler ve sağlık alanında güçlü eğitim sunar."
  },
  "University of Ottawa": {
    ülke: "Kanada",
    şehir: "Ottawa, Ontario",
    sıralama: "Dünya 177.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Kanada'nın iki dilli (Fransızca/İngilizce) en büyük üniversitesidir. Hukuk, sosyal bilimler ve politika alanlarında öne çıkar."
  },
  "Simon Fraser University": {
    ülke: "Kanada",
    şehir: "Burnaby, British Columbia",
    sıralama: "Dünya 251-300.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Bilgisayar bilimi, iletişim, sanat ve çevre bilimlerinde güçlüdür."
  },
  "Dalhousie University": {
    ülke: "Kanada",
    şehir: "Halifax, Nova Scotia",
    sıralama: "Dünya 301-350.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Deniz bilimleri, hukuk ve sağlık programları ile tanınan bir araştırma üniversitesidir."
  },
  "Université Laval": {
    ülke: "Kanada",
    şehir: "Québec City, Québec",
    sıralama: "Dünya 251-300.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Köklü ve Fransızca eğitim veren bir kurum. Tarım, orman bilimleri, mühendislik ve sağlık alanlarında güçlüdür."
  },
  "University of Saskatchewan": {
    ülke: "Kanada",
    şehir: "Saskatoon, Saskatchewan",
    sıralama: "Dünya 351-400.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Veterinerlik, tarım, tıp ve biyolojik bilimlerde öne çıkan bir araştırma üniversitesidir."
  },
  "Concordia University": {
    ülke: "Kanada",
    şehir: "Montréal, Québec",
    sıralama: "Dünya 501-600.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "İletişim, mühendislik, tasarım ve işletme programlarıyla bilinir. Öğrenci toplulukları oldukça aktiftir."
  },
  "Carleton University": {
    ülke: "Kanada",
    şehir: "Ottawa, Ontario",
    sıralama: "Dünya 501-600.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Medya, iletişim, mühendislik, kamu politikası ve uluslararası ilişkiler alanlarında güçlüdür."
  },
  "York University": {
    ülke: "Kanada",
    şehir: "Toronto, Ontario",
    sıralama: "Dünya 351-400.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Kanada'nın en büyük üniversitelerinden biri; hukuk, işletme ve sosyal bilimlerde ünlüdür."
  },
  "Memorial University of Newfoundland": {
    ülke: "Kanada",
    şehir: "St. John's, Newfoundland",
    sıralama: "Dünya 501-600.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Deniz bilimleri, mühendislik ve yer bilimi araştırmalarıyla tanınır."
  },
  "University of Guelph": {
    ülke: "Kanada",
    şehir: "Guelph, Ontario",
    sıralama: "Dünya 401-500.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Tarım, gıda bilimi, veterinerlik ve çevre alanlarında Kanada’nın en iyi üniversitelerindendir."
  },
  "Toronto Metropolitan University": {
    ülke: "Kanada",
    şehir: "Toronto, Ontario",
    sıralama: "Dünya 601-800.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Kent odaklı bir üniversite; medya, tasarım, mühendislik ve işletme alanlarında öne çıkar."
  },
  "University of Victoria": {
    ülke: "Kanada",
    şehir: "Victoria, British Columbia",
    sıralama: "Dünya 351-400.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Deniz bilimleri, mühendislik ve çevre bilimlerinde güçlüdür."
  },
  "University of New Brunswick": {
    ülke: "Kanada",
    şehir: "Fredericton, New Brunswick",
    sıralama: "Dünya 601-800.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Kanada'nın en eski üniversitelerinden biri; mühendislik ve bilgisayar bilimleri ile tanınır."
  },
  "University of Regina": {
    ülke: "Kanada",
    şehir: "Regina, Saskatchewan",
    sıralama: "Dünya 801-1000.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Enerji, çevre bilimleri ve uygulamalı araştırmalarda öne çıkar."
  },
  "University of Lethbridge": {
    ülke: "Kanada",
    şehir: "Lethbridge, Alberta",
    sıralama: "Dünya 1201-1500.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Sanat, sosyal bilimler ve çevre alanlarında güçlü küçük bir araştırma üniversitesidir."
  },
  "Lakehead University": {
    ülke: "Kanada",
    şehir: "Thunder Bay, Ontario",
    sıralama: "Dünya 801-1000.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Ormancılık, sağlık bilimleri, mühendislik ve doğal kaynaklar alanlarında güçlüdür."
  },
  "University of Windsor": {
    ülke: "Kanada",
    şehir: "Windsor, Ontario",
    sıralama: "Dünya 501-600.",
    burs: {
      "üniversite_bursları": "Merit-based burslar, departmental funding ve lisansüstü için assistantship/fellowship imkânları yaygındır.",
      "devlet_bursları": "Vanier ve bazı provincial burslar gibi Kanada hükümeti/eyalet destekleri mevcuttur; bazıları uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – uluslararası öğrenciler kabul edilir; İngilizce/French yeterliliği ve akademik şartlar istenir.",
      "ekstra_notlar": "Co-op/industry bağlantıları burs ve staj fırsatları sağlar; provincial burslar programlara göre değişir."
},
    açıklama: "Otomotiv mühendisliği, hukuk ve işletme programlarıyla bilinir."
  }
  },
 fr: {
  "Université de Lyon": {
    ülke: "Fransa",
    şehir: "Lyon",
    sıralama: "Dünya 150-200.",
    burs: {
      "üniversite_bursları": "Eiffel Excellence Scholarship ve ENS Lyon bünyesindeki Ampère Excellence bursları yaygındır.",
      "devlet_bursları": "Erasmus+ ve bölgesel Auvergne-Rhône-Alpes bursları uluslararası öğrencilere sunulur.",
      "yabancı_öğrenci_kabulü": "Evet – TCF/DELF Fransızca yeterliliği veya İngilizce programlar için IELTS istenir.",
      "ekstra_notlar": "Özellikle fen bilimleri ve beşeri bilimler araştırmalarında Avrupa'nın öncü merkezlerinden biridir."
    },
    açıklama: "Biyoloji, fizik ve diller konusunda uzmanlaşmış, araştırma odaklı bir kurumdur."
  },
  "Université de Montpellier": {
    ülke: "Fransa",
    şehir: "Montpellier",
    sıralama: "Dünya 151-200.",
    burs: {
      "üniversite_bursları": "MUSE (Montpellier University of Excellence) kapsamında araştırma bursları mevcuttur.",
      "devlet_bursları": "Fransız hükümeti BGF bursları ve bölgesel destekler sağlanmaktadır.",
      "yabancı_öğrenci_kabulü": "Evet – Uluslararası öğrenciler için özel karşılama (Welcome Desk) hizmeti bulunur.",
      "ekstra_notlar": "Ekoloji ve çevre bilimleri alanında dünya sıralamasında en üst sıralarda yer alır."
    },
    açıklama: "Dünyanın en eski tıp fakültelerinden birine sahip olup, biyomedikal ve ekoloji alanında liderdir."
  },
  "Université de Bordeaux": {
    ülke: "Fransa",
    şehir: "Bordeaux",
    sıralama: "Dünya 201-300.",
    burs: {
      "üniversite_bursları": "IdEx Bordeaux bursları ve lisansüstü programlar için özel fonlar sağlanır.",
      "devlet_bursları": "Eiffel ve Campus France üzerinden verilen devlet bursları geçerlidir.",
      "yabancı_öğrenci_kabulü": "Evet – Yabancı öğrenciler için hazırlık sınıfları ve dil destekleri mevcuttur.",
      "ekstra_notlar": "Şarap bilimi (enoloji) ve arkeoloji alanlarında dünya çapında benzersiz programlara sahiptir."
    },
    açıklama: "Çok disiplinli yapısıyla bilinen, teknoloji ve sosyal bilimlerde güçlü bir araştırma üniversitesidir."
  },
  "Université de Strasbourg": {
    ülke: "Fransa",
    şehir: "Strazburg",
    sıralama: "Dünya 101-150.",
    burs: {
      "üniversite_bursları": "Nobel ödüllü araştırmacıların fonladığı özel doktora bursları ve başarı bursları bulunur.",
      "devlet_bursları": "Fransa-Almanya ortak bursları ve Avrupa Konseyi bağlantılı fonlar mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Avrupa'nın merkezindeki konumuyla çok uluslu bir öğrenci yapısına sahiptir.",
      "ekstra_notlar": "Kimya alanında dünya çapında 5 Nobel ödülüne sahip çok prestijli bir kurumdur."
    },
    açıklama: "Avrupa kurumlarına yakınlığıyla siyaset bilimi ve kimya alanlarında zirvededir."
  },
  "Université d'Aix-Marseille": {
    ülke: "Fransa",
    şehir: "Marsilya / Aix-en-Provence",
    sıralama: "Dünya 101-150.",
    burs: {
      "üniversite_bursları": "A*MIDEX mükemmeliyet bursları ve fakülte bazlı başarı ödülleri verilir.",
      "devlet_bursları": "Eiffel bursları ve Akdeniz ülkelerine özel değişim bursları mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Frankofon dünyasından ve diğer ülkelerden geniş kabul alır.",
      "ekstra_notlar": "Fransızca konuşulan dünyanın en büyük öğrenci sayısına sahip üniversitelerinden biridir."
    },
    açıklama: "Tıp, hukuk ve astronomi alanlarında Fransa'nın en köklü ve büyük üniversitelerindendir."
  },
  "Université Grenoble Alpes": {
    ülke: "Fransa",
    şehir: "Grenoble",
    sıralama: "Dünya 101-150.",
    burs: {
      "üniversite_bursları": "IDEX Grenoble bursları ve mühendislik öğrencileri için kurumsal fonlar bulunur.",
      "devlet_bursları": "Fransız hükümet bursları ve teknoloji odaklı devlet teşvikleri yaygındır.",
      "yabancı_öğrenci_kabulü": "Evet – Bilimsel araştırma vizeleri ve yabancı araştırmacı desteği yüksektir.",
      "ekstra_notlar": "Fransa'nın 'Silikon Vadisi' olarak bilinen bölgede, sanayi ile iç içedir."
    },
    açıklama: "Nano teknoloji, fizik ve bilgisayar bilimlerinde Avrupa'nın en önemli merkezlerindendir."
  },
  "Université Paris-Saclay": {
    ülke: "Fransa",
    şehir: "Paris (Orsay)",
    sıralama: "Dünya 15.",
    burs: {
      "üniversite_bursları": "Uluslararası Master bursları (yıllık 10.000€) ve üstün başarı bursları verilir.",
      "devlet_bursları": "Eiffel Excellence bursu için en çok tercih edilen kurumlardan biridir.",
      "yabancı_öğrenci_kabulü": "Evet – Çok yüksek akademik standartlar ve mülakat süreci uygulanır.",
      "ekstra_notlar": "Matematik alanında dünya 1.si seçilerek Fields Madalyası kazanan birçok isme ev sahipliği yapar."
    },
    açıklama: "Fransa'nın en iyi araştırma üniversitesi olup, matematik ve fizik alanında dünya devidir."
  },
  "Sciences Po Paris": {
    ülke: "Fransa",
    şehir: "Paris",
    sıralama: "Siyaset Biliminde Dünya 2.",
    burs: {
      "üniversite_bursları": "Emile-Boutmy Bursu (Avrupa dışından gelenler için en büyük burs programı) mevcuttur.",
      "devlet_bursları": "Master ve Doktora düzeyinde Eiffel bursları yoğun olarak kullanılır.",
      "yabancı_öğrenci_kabulü": "Evet – Holistik bir kabul süreci vardır; portfolyo ve mülakat kritiktir.",
      "ekstra_notlar": "Fransa cumhurbaşkanlarının ve uluslararası liderlerin yetiştiği elit bir okuldur."
    },
    açıklama: "Uluslararası ilişkiler, hukuk ve ekonomi alanında dünyanın en prestijli okullarındandır."
  },
  "Université Paris 1 Panthéon-Sorbonne": {
    ülke: "Fransa",
    şehir: "Paris",
    sıralama: "Dünya 250-300.",
    burs: {
      "üniversite_bursları": "Sosyal bilimler ve sanat dalları için özel araştırma ödenekleri sunulur.",
      "devlet_bursları": "CROUS ve Fransız Dışişleri Bakanlığı bursları ile desteklenir.",
      "yabancı_öğrenci_kabulü": "Evet – Tarihi Sorbonne binasında eğitim alma imkanı ile yabancıların gözdesidir.",
      "ekstra_notlar": "Hukuk ve iktisat tarihinde Avrupa'nın en köklü akademik mirasına sahiptir."
    },
    açıklama: "Hukuk, beşeri bilimler ve ekonomi alanında uzmanlaşmış, Paris'in kalbinde bir kurumdur."
  },
  "Université de Lille": {
    ülke: "Fransa",
    şehir: "Lille",
    sıralama: "Dünya 501-600.",
    burs: {
      "üniversite_bursları": "I-SITE ULNE bursları ve Erasmus değişim hibeleri yaygındır.",
      "devlet_bursları": "Kuzey Fransa bölge bursları ve devletin başarı odaklı fonları mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Avrupa'nın kavşak noktasındaki konumuyla yüksek erişilebilirlik sunar.",
      "ekstra_notlar": "Sağlık teknolojileri ve tekstil mühendisliği alanında çok güçlü sanayi bağları vardır."
    },
    açıklama: "Kuzey Fransa'nın en büyük eğitim merkezi olup, teknoloji ve tıp bilimlerinde öne çıkar."
  },
  "École des Ponts ParisTech": {
    ülke: "Fransa",
    şehir: "Champs-sur-Marne",
    sıralama: "Dünya 192.",
    burs: {
      "üniversite_bursları": "Kurumsal vakıf bursları ve liyakat bazlı başarı ödülleri mevcuttur.",
      "devlet_bursları": "Fransız Hükümeti BGF bursları ve uluslararası mobilite destekleri sunulur.",
      "yabancı_öğrenci_kabulü": "Evet – Mühendislik ve şehir planlama alanlarında çok seçici bir kabul süreci vardır.",
      "ekstra_notlar": "Dünyanın en eski mühendislik okullarından biri olup sürdürülebilir kalkınma üzerine uzmanlaşmıştır."
    },
    açıklama: "İnşaat mühendisliği, ekonomi ve çevre bilimlerinde Fransa'nın en prestijli okuludur."
  },
  "Université Paris-Cité": {
    ülke: "Fransa",
    şehir: "Paris",
    sıralama: "Dünya 155.",
    burs: {
      "üniversite_bursları": "MIEM Excellence burs programı kapsamında uluslararası öğrencilere finansal destek sağlanır.",
      "devlet_bursları": "Eiffel Excellence ve Campus France üzerinden sağlanan devlet fonları geçerlidir.",
      "yabancı_öğrenci_kabulü": "Evet – Sağlık ve temel bilimler fakülteleri uluslararası adaylara açıktır.",
      "ekstra_notlar": "Paris'in merkezinde bulunan üniversite, tıp ve diş hekimliği eğitiminde liderdir."
    },
    açıklama: "Tıp, hukuk ve temel bilimlerin birleştiği, Avrupa'nın en büyük araştırma odaklı üniversitelerinden biridir."
  },
  "ENS Paris-Saclay": {
    ülke: "Fransa",
    şehir: "Gif-sur-Yvette",
    sıralama: "Dünya 300-350.",
    burs: {
      "üniversite_bursları": "Uluslararası yüksek lisans bursları ve araştırma asistanlığı imkanları bulunur.",
      "devlet_bursları": "Fransız hükümetinin sunduğu üstün başarı burslarına (Eiffel) tam uyumludur.",
      "yabancı_öğrenci_kabulü": "Evet – Akademik kariyer hedefleyen üst düzey öğrenciler için mülakatla alım yapar.",
      "ekstra_notlar": "Öğrencilerinin çoğu geleceğin profesörleri ve araştırmacıları olarak yetiştirilir."
    },
    açıklama: "Uygulamalı bilimler, mühendislik ve sosyal bilimlerde öğretmen-araştırmacı yetiştiren elit bir kurumdur."
  },
  "Université de Lorraine": {
    ülke: "Fransa",
    şehir: "Nancy / Metz",
    sıralama: "Dünya 401-500.",
    burs: {
      "üniversite_bursları": "Erasmus Mundus ve ortak derece programları için özel hibe paketleri mevcuttur.",
      "devlet_bursları": "Bölgesel Grand Est fonları ve devletin sunduğu konaklama destekleri yaygındır.",
      "yabancı_öğrenci_kabulü": "Evet – Mühendislik ve metalürji alanlarında yabancı öğrenci oranı yüksektir.",
      "ekstra_notlar": "Avrupa'nın kalbinde, Almanya ve Lüksemburg sınırına yakınlığıyla stratejik öneme sahiptir."
    },
    açıklama: "Maden mühendisliği, malzeme bilimi ve inovasyon alanlarında Fransa'nın lokomotifidir."
  },
  "Université de Nice Sophia Antipolis": {
    ülke: "Fransa",
    şehir: "Nice",
    sıralama: "Dünya 450-500.",
    burs: {
      "üniversite_bursları": "Université Côte d'Azur bünyesindeki IDEX mükemmeliyet bursları sunulmaktadır.",
      "devlet_bursları": "Eiffel ve bölgesel Akdeniz iş birliği bursları mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Fransız Rivierası'nın merkezinde geniş uluslararası topluluğa sahiptir.",
      "ekstra_notlar": "Avrupa'nın en büyük teknoloji parkı olan Sophia Antipolis ile doğrudan bağlantılıdır."
    },
    açıklama: "Bilgi teknolojileri, hukuk ve deniz bilimlerinde uzmanlaşmış dinamik bir üniversitedir."
  },
  "Université de Rennes 1": {
    ülke: "Fransa",
    şehir: "Rennes",
    sıralama: "Dünya 501-600.",
    burs: {
      "üniversite_bursları": "Bilişim ve matematik alanında araştırma laboratuvarları tarafından desteklenen burslar bulunur.",
      "devlet_bursları": "Britanya bölge bursları ve Fransız elçilik fonları geçerlidir.",
      "yabancı_öğrenci_kabulü": "Evet – Yazılım mühendisliği ve siber güvenlik programları için yabancı ilgisi yüksektir.",
      "ekstra_notlar": "Fransa'nın siber güvenlik ve telekomünikasyon araştırma merkezidir."
    },
    açıklama: "Bilgisayar bilimleri, ekonomi ve sağlık bilimlerinde Batı Fransa'nın en güçlü üniversitesidir."
  },
  "Université Toulouse III - Paul Sabatier": {
    ülke: "Fransa",
    şehir: "Toulouse",
    sıralama: "Dünya 301-400.",
    burs: {
      "üniversite_bursları": "Havacılık ve uzay bilimleri alanında endüstriyel destekli burslar mevcuttur.",
      "devlet_bursları": "Eiffel bursları ve Occitanie bölgesi öğrenci yardım fonları sunulur.",
      "yabancı_öğrenci_kabulü": "Evet – Havacılık başkentinde bulunması sebebiyle yabancı mühendis adayları için idealdir.",
      "ekstra_notlar": "Airbus ve Avrupa Uzay Ajansı (ESA) ile çok yakın araştırma ortaklıkları yürütür."
    },
    açıklama: "Havacılık, uzay teknolojileri ve doğa bilimlerinde Avrupa'nın önde gelen isimlerinden biridir."
  },
  "École Normale Supérieure (ENS Paris)": {
    ülke: "Fransa",
    şehir: "Paris (Ulm)",
    sıralama: "Dünya 24 (PSL çatısı altında).",
    burs: {
      "üniversite_bursları": "Uluslararası Seçme Sınavı'nı kazananlara aylık yaklaşık 1000€ maaş/burs verilir.",
      "devlet_bursları": "Devletin en üst düzey akademik başarı fonları bu okul öğrencilerine tahsis edilir.",
      "yabancı_öğrenci_kabulü": "Evet – Çok kısıtlı kontenjan ve olağanüstü zorlukta giriş sınavları vardır.",
      "ekstra_notlar": "Mezunları arasında 14 Nobel ve 11 Fields madalyası sahibi bulunan efsanevi bir okuldur."
    },
    açıklama: "Fransa'nın en seçkin yükseköğretim kurumu olup bilim ve felsefe dünyasına yön verir."
  },
  "Université de Nantes": {
    ülke: "Fransa",
    şehir: "Nantes",
    sıralama: "Dünya 601-800.",
    burs: {
      "üniversite_bursları": "LabEx ve uluslararası değişim hibeleriyle öğrencilere destek olunur.",
      "devlet_bursları": "Pays de la Loire bölge bursları ve sosyal yardım destekleri (CROUS) mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Gemi inşaatı ve yenilenebilir enerji programlarında yabancı öğrenci kabulü yaygındır.",
      "ekstra_notlar": "Deniz teknolojileri ve lojistik alanlarında Fransa'nın en iyi eğitimlerinden birini sunar."
    },
    açıklama: "Çok yönlü eğitimi ve sanayi iş birlikleriyle tanınan modern bir liman şehri üniversitesidir."
  },
  "Université de Versailles Saint-Quentin": {
    ülke: "Fransa",
    şehir: "Versay",
    sıralama: "Dünya 401-500.",
    burs: {
      "üniversite_bursları": "İklim bilimi ve çevre araştırmaları için özel proje bazlı fonlar bulunur.",
      "devlet_bursları": "Ile-de-France bölge destekleri ve devlet başarı bursları geçerlidir.",
      "yabancı_öğrenci_kabulü": "Evet – İklim değişikliği ve otomotiv mühendisliği yüksek lisansları yabancılara açıktır.",
      "ekstra_notlar": "İklim ve çevre araştırmalarında dünyanın en saygın kuruluşlarından biridir."
    },
    açıklama: "Atmosfer bilimleri, tıp ve çevre mühendisliğinde uzmanlaşmış saygın bir kurumdur."
  },
  "Université de Strazburg": {
    ülke: "Fransa",
    şehir: "Strazburg",
    sıralama: "Dünya 101-150.",
    burs: {
      "üniversite_bursları": "Nobel ödüllü araştırmacıların fonladığı özel doktora bursları ve başarı bursları bulunur.",
      "devlet_bursları": "Fransa-Almanya ortak bursları ve Avrupa Konseyi bağlantılı fonlar mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Avrupa'nın merkezindeki konumuyla çok uluslu bir öğrenci yapısına sahiptir.",
      "ekstra_notlar": "Kimya alanında dünya çapında 5 Nobel ödülüne sahip çok prestijli bir kurumdur."
    },
    açıklama: "Avrupa kurumlarına yakınlığıyla siyaset bilimi ve kimya alanlarında zirvededir."
  },
  "Université de Montpellier": {
    ülke: "Fransa",
    şehir: "Montpellier",
    sıralama: "Dünya 151-200.",
    burs: {
      "üniversite_bursları": "MUSE (Montpellier University of Excellence) kapsamında araştırma bursları mevcuttur.",
      "devlet_bursları": "Fransız hükümeti BGF bursları ve bölgesel destekler sağlanmaktadır.",
      "yabancı_öğrenci_kabulü": "Evet – Uluslararası öğrenciler için özel karşılama (Welcome Desk) hizmeti bulunur.",
      "ekstra_notlar": "Ekoloji ve çevre bilimleri alanında dünya sıralamasında en üst sıralarda yer alır."
    },
    açıklama: "Dünyanın en eski tıp fakültelerinden birine sahip olup, biyomedikal ve ekoloji alanında liderdir."
  },
  "Université de Bordeaux": {
    ülke: "Fransa",
    şehir: "Bordeaux",
    sıralama: "Dünya 201-300.",
    burs: {
      "üniversite_bursları": "IdEx Bordeaux bursları ve lisansüstü programlar için özel fonlar sağlanır.",
      "devlet_bursları": "Eiffel ve Campus France üzerinden verilen devlet bursları geçerlidir.",
      "yabancı_öğrenci_kabulü": "Evet – Yabancı öğrenciler için hazırlık sınıfları ve dil destekleri mevcuttur.",
      "ekstra_notlar": "Şarap bilimi (enoloji) ve arkeoloji alanlarında dünya çapında benzersiz programlara sahiptir."
    },
    açıklama: "Çok disiplinli yapısıyla bilinen, teknoloji ve sosyal bilimlerde güçlü bir araştırma üniversitesidir."
  },
  "Université d'Aix-Marseille": {
    ülke: "Fransa",
    şehir: "Marsilya / Aix-en-Provence",
    sıralama: "Dünya 101-150.",
    burs: {
      "üniversite_bursları": "A*MIDEX mükemmeliyet bursları ve fakülte bazlı başarı ödülleri verilir.",
      "devlet_bursları": "Eiffel bursları ve Akdeniz ülkelerine özel değişim bursları mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Frankofon dünyasından ve diğer ülkelerden geniş kabul alır.",
      "ekstra_notlar": "Fransızca konuşulan dünyanın en büyük öğrenci sayısına sahip üniversitelerinden biridir."
    },
    açıklama: "Tıp, hukuk ve astronomi alanlarında Fransa'nın en köklü ve büyük üniversitelerindendir."
  },
  "Université de Lyon": {
    ülke: "Fransa",
    şehir: "Lyon",
    sıralama: "Dünya 150-200.",
    burs: {
      "üniversite_bursları": "Eiffel Excellence Scholarship ve ENS Lyon bünyesindeki Ampère Excellence bursları yaygındır.",
      "devlet_bursları": "Erasmus+ ve bölgesel Auvergne-Rhône-Alpes bursları uluslararası öğrencilere sunulur.",
      "yabancı_öğrenci_kabulü": "Evet – TCF/DELF Fransızca yeterliliği veya İngilizce programlar için IELTS istenir.",
      "ekstra_notlar": "Özellikle fen bilimleri ve beşeri bilimler araştırmalarında Avrupa'nın öncü merkezlerinden biridir."
    },
    açıklama: "Biyoloji, fizik ve diller konusunda uzmanlaşmış, araştırma odaklı bir kurumdur."
  },
  "Université de Lille": {
    ülke: "Fransa",
    şehir: "Lille",
    sıralama: "Dünya 501-600.",
    burs: {
      "üniversite_bursları": "I-SITE ULNE bursları ve Erasmus değişim hibeleri yaygındır.",
      "devlet_bursları": "Kuzey Fransa bölge bursları ve devletin başarı odaklı fonları mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Avrupa'nın kavşak noktasındaki konumuyla yüksek erişilebilirlik sunar.",
      "ekstra_notlar": "Sağlık teknolojileri ve tekstil mühendisliği alanında çok güçlü sanayi bağları vardır."
    },
    açıklama: "Kuzey Fransa'nın en büyük eğitim merkezi olup, teknoloji ve tıp bilimlerinde öne çıkar."
  },
  "Université de Nantes": {
    ülke: "Fransa",
    şehir: "Nantes",
    sıralama: "Dünya 601-800.",
    burs: {
      "üniversite_bursları": "LabEx ve uluslararası değişim hibeleriyle öğrencilere destek olunur.",
      "devlet_bursları": "Pays de la Loire bölge bursları ve sosyal yardım destekleri (CROUS) mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Gemi inşaatı ve yenilenebilir enerji programlarında yabancı öğrenci kabulü yaygındır.",
      "ekstra_notlar": "Deniz teknolojileri ve lojistik alanlarında Fransa'nın en iyi eğitimlerinden birini sunar."
    },
    açıklama: "Çok yönlü eğitimi ve sanayi iş birlikleriyle tanınan modern bir liman şehri üniversitesidir."
  },
  "Université Clermont Auvergne": {
    ülke: "Fransa",
    şehir: "Clermont-Ferrand",
    sıralama: "Dünya 601-800.",
    burs: {
      "üniversite_bursları": "I-SITE CAP 20-25 mükemmeliyet bursları uluslararası öğrencilere açıktır.",
      "devlet_bursları": "Auvergne bölgesi ve Campus France bursları kullanılabilir.",
      "yabancı_öğrenci_kabulü": "Evet – Özellikle volkanoloji ve malzeme bilimi gibi spesifik alanlarda yabancı çeker.",
      "ekstra_notlar": "Michelin genel merkezine yakınlığı sayesinde mühendislik öğrencileri için staj imkanı çoktur."
    },
    açıklama: "Fransa'nın orta bölgesinde, sürdürülebilir kalkınma ve mühendislikte güçlü bir üniversitedir."
  },
  "Université de Poitiers": {
    ülke: "Fransa",
    şehir: "Poitiers",
    sıralama: "Dünya 801-1000.",
    burs: {
      "üniversite_bursları": "Üniversite içi başarı ödenekleri ve hareketlilik destekleri mevcuttur.",
      "devlet_bursları": "Eiffel ve CROUS sosyal destek paketleri uluslararası adaylara açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – Fransızca dil kursları (FLE) konusunda Fransa'nın en iyi merkezlerinden biridir.",
      "ekstra_notlar": "1431 yılında kurulan üniversite, Avrupa'nın en eski eğitim geleneklerinden birine sahiptir."
    },
    açıklama: "Hukuk, edebiyat ve biyomedikal alanlarında köklü bir geçmişe ve uygun yaşam maliyetlerine sahiptir."
  },
  "Université d'Orléans": {
    ülke: "Fransa",
    şehir: "Orléans",
    sıralama: "Dünya 801-1000.",
    burs: {
      "üniversite_bursları": "Fen ve teknoloji laboratuvarları tarafından sağlanan proje bazlı burslar bulunur.",
      "devlet_bursları": "Centre-Val de Loire bölge bursları ve Eiffel programı geçerlidir.",
      "yabancı_öğrenci_kabulü": "Evet – Paris'e yakınlığı ve nispeten kolay kabul şartlarıyla tercih edilir.",
      "ekstra_notlar": "Enerji, otomotiv ve kozmetik vadisi (Cosmetic Valley) ile güçlü bağları vardır."
    },
    açıklama: "Özellikle kimya ve kozmetik bilimleri araştırmalarında öncü bir konuma sahiptir."
  },
  "INSA Lyon": {
    ülke: "Fransa",
    şehir: "Lyon (Villeurbanne)",
    sıralama: "Mühendislikte Fransa'nın en iyilerinden.",
    burs: {
      "üniversite_bursları": "Gaston Berger bursları ve vakıf destekli başarı ödenekleri mevcuttur.",
      "devlet_bursları": "Eiffel ve bölgesel sanayi iş birliği bursları teknik projeler için sunulur.",
      "yabancı_öğrenci_kabulü": "Evet – 'ASINSA' ve 'AMERINSA' gibi uluslararası hazırlık programları vardır.",
      "ekstra_notlar": "Fransa'nın en büyük mühendis yetiştiren kurumlarından biridir ve sanayi ile çok iç içedir."
    },
    açıklama: "Uygulamalı bilimler ve mühendislik eğitiminde Avrupa'nın referans noktalarından biridir."
  },
  "Université de Rennes 2": {
    ülke: "Fransa",
    şehir: "Rennes",
    sıralama: "Dünya 801-1000.",
    burs: {
      "üniversite_bursları": "Sanat ve beşeri bilimler araştırmaları için hareketlilik bursları sağlanır.",
      "devlet_bursları": "CROUS sosyal yardım bursları ve Britanya bölgesi öğrenci destekleri mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Dil bilimi ve yabancı diller eğitimi (FLE) konusunda çok popülerdir.",
      "ekstra_notlar": "Batı Fransa'nın en büyük sanat, edebiyat ve sosyal bilimler merkezidir."
    },
    açıklama: "Psikoloji, sanat ve diller alanında uzmanlaşmış, kültürel dinamizmi yüksek bir üniversitedir."
  },
  "Université de Rouen Normandie": {
    ülke: "Fransa",
    şehir: "Rouen",
    sıralama: "Dünya 801-1000.",
    burs: {
      "üniversite_bursları": "Erasmus+ ve ikili anlaşmalar kapsamında öğrenci değişim hibeleri yaygındır.",
      "devlet_bursları": "Normandiya bölge bursları ve Fransız hükümeti liyakat bursları sunulur.",
      "yabancı_öğrenci_kabulü": "Evet – Tıp ve eczacılık fakültelerinde yabancı kontenjanları bulunur.",
      "ekstra_notlar": "Lojistik ve liman yönetimi gibi spesifik alanlarda güçlü sektörel bağlara sahiptir."
    },
    açıklama: "Tıp, kimya ve lojistik alanlarında Normandiya bölgesinin lokomotif eğitim kurumudur."
  },
  "Université de Technology de Compiègne (UTC)": {
    ülke: "Fransa",
    şehir: "Compiègne",
    sıralama: "Fransa Mühendislik Sıralaması 1-5.",
    burs: {
      "üniversite_bursları": "Üniversite-sanayi ortaklığıyla verilen proje bazlı araştırma bursları mevcuttur.",
      "devlet_bursları": "Eiffel bursları ve teknoloji geliştirme odaklı devlet fonları sunulur.",
      "yabancı_öğrenci_kabulü": "Evet – İngilizce verilen yüksek lisans programları yabancı öğrencilere açıktır.",
      "ekstra_notlar": "Mezunları iş dünyasına en hızlı katılan mühendislik okullarından biridir."
    },
    açıklama: "Yenilikçi eğitim modeliyle bilinen, mühendislik ve inovasyon odaklı bir teknoloji üniversitesidir."
  },
  "Université d'Angers": {
    ülke: "Fransa",
    şehir: "Angers",
    sıralama: "Dünya 1000+.",
    burs: {
      "üniversite_bursları": "Turizm ve otelcilik öğrencileri için özel sektörel burs imkanları bulunur.",
      "devlet_bursları": "Pays de la Loire bölgesel destekleri ve standart devlet bursları geçerlidir.",
      "yabancı_öğrenci_kabulü": "Evet – Sağlık bilimleri ve turizm yönetimi bölümleri yabancıların gözdesidir.",
      "ekstra_notlar": "Öğrenci yaşam kalitesi açısından Fransa'nın en iyi şehirlerinden biri olarak seçilmiştir."
    },
    açıklama: "Bitki bilimleri (horticulture), turizm ve tıp alanlarında çok güçlü bir akademik altyapıya sahiptir."
  },
  "Université de Caen Normandie": {
    ülke: "Fransa",
    şehir: "Caen",
    sıralama: "Dünya 801-1000.",
    burs: {
      "üniversite_bursları": "Uluslararası ilişkiler ofisi tarafından yönetilen değişim ve başarı hibeleri mevcuttur.",
      "devlet_bursları": "BGF (Bourses du Gouvernement Français) programına dahildir.",
      "yabancı_öğrenci_kabulü": "Evet – Özellikle tarih ve deniz bilimleri alanında uluslararası araştırmacılar çeker.",
      "ekstra_notlar": "1432 yılında kurulan üniversite, tarihi dokusu ve modern laboratuvarlarıyla bilinir."
    },
    açıklama: "Nükleer fizik, deniz bilimleri ve hukuk alanlarında uzmanlaşmış köklü bir kuzey üniversitesidir."
  },
  "EM Lyon Business School": {
    ülke: "Fransa",
    şehir: "Lyon (Ecully)",
    sıralama: "Avrupa İşletme Okulları Sıralaması 10-12.",
    burs: {
      "üniversite_bursları": "Early Bird (erken kayıt) indirimleri ve liyakat bazlı okul içi burslar verilir.",
      "devlet_bursları": "Eiffel Excellence bursu işletme yüksek lisansı için bu okulda geçerlidir.",
      "yabancı_öğrenci_kabulü": "Evet – GMAT/GRE puanı ve mülakat ile dünya genelinden öğrenci kabul eder.",
      "ekstra_notlar": "Girişimcilik ve dijital pazarlama alanında Avrupa'nın en iyi ekosistemlerinden birine sahiptir."
    },
    açıklama: "Dünya çapında 'Triple Crown' akreditasyonuna sahip elit bir işletme ve yönetim okuludur."
  },
  "Université de Reims Champagne-Ardenne": {
    ülke: "Fransa",
    şehir: "Reims",
    sıralama: "Dünya 1000+.",
    burs: {
      "üniversite_bursları": "Tarım ve gıda teknolojileri alanındaki projeler için vakıf bursları sağlanır.",
      "devlet_bursları": "Grand Est bölge bursları ve ulusal başarı fonları mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Paris'e trenle 45 dakika mesafede olmasıyla yabancılar için caziptir.",
      "ekstra_notlar": "Biyoteknoloji ve sürdürülebilir tarım araştırmalarında Fransa'nın merkez üssüdür."
    },
    açıklama: "Gıda bilimi, ambalaj mühendisliği ve tıp fakültesiyle öne çıkan bir bölge üniversitesidir."
  },
  "Université Jean Moulin Lyon 3": {
    ülke: "Fransa",
    şehir: "Lyon",
    sıralama: "Sosyal Bilimlerde Fransa'da Üst Sıralar.",
    burs: {
      "üniversite_bursları": "Hukuk ve uluslararası ilişkiler öğrencileri için başarı odaklı fonlar bulunur.",
      "devlet_bursları": "CROUS sosyal destekleri ve Fransız hükümet bursları mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Uluslararası hukuk ve yönetim alanında çok sayıda yabancı öğrencisi vardır.",
      "ekstra_notlar": "Frankofoni üzerine yaptığı çalışmalarla dünya çapında bir ağa sahiptir."
    },
    açıklama: "Hukuk, yönetim, diller ve sosyal bilimler üzerine yoğunlaşmış prestijli bir kurumdur."
  },
  "CentraleSupélec": {
    ülke: "Fransa",
    şehir: "Gif-sur-Yvette (Paris)",
    sıralama: "Mühendislikte Dünya 15-20.",
    burs: {
      "üniversite_bursları": "Kurumsal vakıf bursları ve sanayi devlerinin (Total, Airbus vb.) fonladığı burslar mevcuttur.",
      "devlet_bursları": "Eiffel bursu için en yüksek önceliğe sahip elit okullardan biridir.",
      "yabancı_öğrenci_kabulü": "Evet – 'Grandes Écoles' sınavı veya uluslararası seçkin dosyalarla alım yapar.",
      "ekstra_notlar": "Fransa'nın en iyi mühendislerini, CEO'larını ve araştırmacılarını yetiştirir."
    },
    açıklama: "Paris-Saclay bünyesinde yer alan, mühendislik bilimlerinde dünyanın en seçkin okullarından biridir."
  }
 },
 nl: {
    "University of Amsterdam (UvA)": {
      ülke: "Hollanda",
      şehir: "Amsterdam",
      sıralama: "Dünya 55.",
      burs: {
        "üniversite_bursları": "Amsterdam Merit Scholarship (AMS) ve Amsterdam Excellence Scholarship (AES) gibi prestijli programlar mevcuttur.",
        "devlet_bursları": "NL Scholarship (eski adıyla Holland Scholarship) uluslararası öğrenciler için 5.000€ destek sunar.",
        "yabancı_öğrenci_kabulü": "Evet – Çok uluslu bir öğrenci yapısına sahiptir; İngilizce yeterliliği (IELTS/TOEFL) temel şarttır.",
        "ekstra_notlar": "Avrupa'nın en popüler öğrenci şehirlerinden birinde, sosyal bilimler ve iletişim alanında dünya lideridir."
      },
      açıklama: "Medya, iletişim ve psikoloji alanlarında dünyanın en iyi üniversiteleri arasında yer alan köklü bir araştırma kurumudur."
    },
    "Delft University of Technology (TU Delft)": {
      ülke: "Hollanda",
      şehir: "Delft",
      sıralama: "Dünya 47.",
      burs: {
        "üniversite_bursları": "Justus & Louise van Effen Excellence Scholarships (tam burs + yaşam gideri) en popüler olanıdır.",
        "devlet_bursları": "NL Scholarship ve çeşitli endüstriyel fonlar (Siemens, Philips vb.) teknik projeleri destekler.",
        "yabancı_öğrenci_kabulü": "Evet – Mühendislik fakülteleri dünya çapından en yetenekli öğrencileri kabul eder.",
        "ekstra_notlar": "Mimarlık ve inşaat mühendisliği alanlarında dünyanın ilk 5 üniversitesi arasındadır."
      },
      açıklama: "Mühendislik, tasarım ve teknoloji alanında Avrupa'nın en prestijli teknik üniversitelerinden biridir."
    },
    "Utrecht University": {
      ülke: "Hollanda",
      şehir: "Utrecht",
      sıralama: "Dünya 107.",
      burs: {
        "üniversite_bursları": "Utrecht Excellence Scholarships ve liyakat bazlı fakülte ödülleri sunulur.",
        "devlet_bursları": "NL Scholarship programına dahildir ve Erasmus+ hibeleri yaygın olarak kullanılır.",
        "yabancı_öğrenci_kabulü": "Evet – Araştırma odaklı master programlarında uluslararası öğrenci oranı oldukça yüksektir.",
        "ekstra_notlar": "Sürdürülebilirlik ve tıp araştırmalarında Avrupa'nın en aktif merkezlerinden biridir."
      },
      açıklama: "Bilimsel araştırmalardaki kalitesi ve disiplinlerarası eğitim modeliyle tanınan tarihi bir üniversitedir."
    },
    "Leiden University": {
      ülke: "Hollanda",
      şehir: "Leiden / Lahey",
      sıralama: "Dünya 131.",
      burs: {
        "üniversite_bursları": "Leiden University Excellence Scholarship (LexS) programı okul ücretinde büyük indirimler sağlar.",
        "devlet_bursları": "NL Scholarship ve Avrupa Birliği dışından gelenler için özel fonlar mevcuttur.",
        "yabancı_öğrenci_kabulü": "Evet – Hukuk ve uluslararası ilişkiler programları için küresel bir merkezdir.",
        "ekstra_notlar": "Hollanda'nın en eski üniversitesidir ve Lahey kampüsü uluslararası hukuk ile iç içedir."
      },
      açıklama: "Arkeoloji, hukuk ve beşeri bilimler alanlarında dünya çapında ün yapmış, kraliyet ailesinin de tercih ettiği bir okuldur."
    },
    "Eindhoven University of Technology (TU/e)": {
      ülke: "Hollanda",
      şehir: "Eindhoven",
      sıralama: "Dünya 124.",
      burs: {
        "üniversite_bursları": "Amandus H. Lundqvist Scholarship Programı kapsamında okul ücreti ve yaşam gideri desteği verilir.",
        "devlet_bursları": "Brainport bölgesi sanayi bursları (ASML, NXP) teknoloji öğrencileri için mevcuttur.",
        "yabancı_öğrenci_kabulü": "Evet – Teknik bölümlerin tamamında İngilizce eğitim seçeneği sunulur.",
        "ekstra_notlar": "Avrupa'nın teknoloji üssü Brainport bölgesinde yer aldığı için staj ve iş imkanları çok geniştir."
      },
      açıklama: "Yapay zeka, yenilenebilir enerji ve veri bilimi konularında sanayi ile en yakın çalışan teknik üniversitedir."
    },
    "University of Groningen": {
      ülke: "Hollanda",
      şehir: "Groningen",
      sıralama: "Dünya 139.",
      burs: {
        "üniversite_bursları": "Eric Bleumink Fund (özellikle gelişmekte olan ülkelerden gelen master öğrencileri için) mevcuttur.",
        "devlet_bursları": "NL Scholarship ve uluslararası yetenek bursları programı uygulanır.",
        "yabancı_öğrenci_kabulü": "Evet – Tam bir öğrenci şehri olması sebebiyle yabancıların en çok tercih ettiği yerlerden biridir.",
        "ekstra_notlar": "Nobel ödüllü bilim insanlarına sahip, çok geniş kapsamlı bir araştırma üniversitesidir."
      },
      açıklama: "Doğa bilimleri ve ekonomi alanında güçlü, kuzey Hollanda'nın en büyük akademik merkezidir."
    },
    "Wageningen University & Research": {
      ülke: "Hollanda",
      şehir: "Wageningen",
      sıralama: "Tarım ve Ormancılıkta Dünya 1.",
      burs: {
        "üniversite_bursları": "Africa Scholarship Programme ve liyakat bazlı yetenek bursları bulunur.",
        "devlet_bursları": "Gıda ve çevre projeleri için Hollanda hükümeti destekli özel fonlar sunulur.",
        "yabancı_öğrenci_kabulü": "Evet – Dünyanın her yerinden çevre bilimcileri ve gıda mühendislerini kabul eder.",
        "ekstra_notlar": "Sürdürülebilir gıda sistemleri konusunda tartışmasız dünyanın en iyi üniversitesidir."
      },
      açıklama: "Yaşam bilimleri, gıda üretimi ve çevre koruma alanlarında dünya çapında bir ihtisas üniversitesidir."
    },
    "Erasmus University Rotterdam": {
      ülke: "Hollanda",
      şehir: "Rotterdam",
      sıralama: "Dünya 176.",
      burs: {
        "üniversite_bursları": "Erasmus University Holland Scholarship ve fakülte bazlı (RSM, ESE) başarı bursları mevcuttur.",
        "devlet_bursları": "Ekonomi ve yönetim araştırmaları için devlet teşvikli fonlar sağlanır.",
        "yabancı_öğrenci_kabulü": "Evet – İşletme okulu (RSM) Avrupa'nın en uluslararası kurumlarından biridir.",
        "ekstra_notlar": "Modern kampüsü ve liman şehri dinamizmiyle ekonomi öğrencileri için idealdir."
      },
      açıklama: "İşletme, ekonomi ve sağlık yönetimi alanlarında Avrupa'nın en iyi okulları arasında gösterilir."
    },
    "Vrije Universiteit Amsterdam (VU)": {
      ülke: "Hollanda",
      şehir: "Amsterdam",
      sıralama: "Dünya 207.",
      burs: {
        "üniversite_bursları": "VU Fellowship Programme (VUFP) üstün başarılı uluslararası öğrencilere tam burs sağlar.",
        "devlet_bursları": "NL Scholarship ve sosyal sorumluluk projeleri bazlı fonlar mevcuttur.",
        "yabancı_öğrenci_kabulü": "Evet – Toplumsal değerlere önem veren, kapsayıcı bir uluslararası ortam sunar.",
        "ekstra_notlar": "Amsterdam'ın iş merkezinde (Zuidas) yer alması finans öğrencileri için büyük avantajdır."
      },
      açıklama: "İnsan bilimleri, hukuk ve yaşam bilimlerinde güçlü, toplum odaklı bir araştırma üniversitesidir."
    },
    "Twente University": {
      ülke: "Hollanda",
      şehir: "Enschede",
      sıralama: "Dünya 210.",
      burs: {
        "üniversite_bursları": "University of Twente Scholarship (UTS) yıllık 3.000€ ile 22.000€ arası destek sağlar.",
        "devlet_bursları": "KIP (Kipaji Scholarship) gibi özel yetenek fonları ve NL Scholarship mevcuttur.",
        "yabancı_öğrenci_kabulü": "Evet – Hollanda'nın tek 'kampüs üniversitesi' olma özelliğiyle sosyal entegrasyonu kolaydır.",
        "ekstra_notlar": "Teknoloji ile sosyal bilimleri birleştiren 'High Tech Human Touch' felsefesiyle eğitim verir."
      },
      açıklama: "Mühendislik, dijital teknolojiler ve kamu yönetimi alanlarında yenilikçi bir teknik üniversitedir."
    }
  },
  "Maastricht University": {
    ülke: "Hollanda",
    şehir: "Maastricht",
    sıralama: "Dünya 127.",
    burs: {
      "üniversite_bursları": "Maastricht University Holland-High Potential Scholarship (tam burs + yaşam gideri) oldukça cömerttir.",
      "devlet_bursları": "NL Scholarship ve AB dışı öğrenciler için özel Orange Tulip Scholarship (OTS) imkanları bulunur.",
      "yabancı_öğrenci_kabulü": "Evet – Avrupa'nın en uluslararası üniversitesi seçilmiştir; programların %50'den fazlası İngilizcedir.",
      "ekstra_notlar": "Problem-Based Learning (PBL) eğitim sistemiyle dünyaca ünlüdür; interaktif dersler ön plandadır."
    },
    açıklama: "Avrupa hukuku, uluslararası işletme ve tıp alanlarında Avrupa'nın en prestijli eğitim merkezlerinden biridir."
  },
  "Radboud University": {
    ülke: "Hollanda",
    şehir: "Nijmegen",
    sıralama: "Dünya 139.",
    burs: {
      "üniversite_bursları": "Radboud Scholarship Programme (RSP) okul ücretini büyük oranda karşılar.",
      "devlet_bursları": "NL Scholarship ve çeşitli araştırma fonları uluslararası master öğrencilerine açıktir.",
      "yabancı_öğrenci_kabulü": "Evet – Öğrenci memnuniyet anketlerinde Hollanda'nın en iyi geleneksel üniversitesi seçilmiştir.",
      "ekstra_notlar": "Fizik ve bilişsel nörobilim alanlarında dünya çapında araştırma laboratuvarlarına sahiptir."
    },
    açıklama: "Güçlü araştırma altyapısı ve öğrenci odaklı kampüs yaşamıyla tanınan köklü bir kurumdur."
  },
  "Tilburg University": {
    ülke: "Hollanda",
    şehir: "Tilburg",
    sıralama: "İşletme ve Ekonomide Dünya 37.",
    burs: {
      "üniversite_bursları": "Tilburg University Holland Scholarship ve çeşitli liyakat bazlı muafiyetler sunulur.",
      "devlet_bursları": "NL Scholarship ve sosyal bilimler araştırmaları için hükümet destekli fonlar mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Ekonomi ve veri bilimi bölümleri çok yoğun yabancı öğrenci talebi alır.",
      "ekstra_notlar": "Hukuk ve psikoloji alanlarında Avrupa'nın en iyi akademik yayın yapan okullarından biridir."
    },
    açıklama: "Ekonomi, işletme ve hukuk alanlarında uzmanlaşmış, dünya çapında saygın bir araştırma üniversitesidir."
  },
  "Hanze University of Applied Sciences": {
    ülke: "Hollanda",
    şehir: "Groningen",
    sıralama: "Uygulamalı Bilimlerde Hollanda'nın Zirvesi.",
    burs: {
      "üniversite_bursları": "Hanze Scholarship ve yaratıcı sanatlar öğrencileri için özel yetenek bursları bulunur.",
      "devlet_bursları": "NL Scholarship programına dahil olan en popüler uygulamalı bilimler okuludur.",
      "yabancı_öğrenci_kabulü": "Evet – Pratik eğitim odaklı olduğu için iş dünyasına hızlı atılmak isteyen yabancılar için idealdir.",
      "ekstra_notlar": "Müzik ve sanat konservatuvarları (Prince Claus Conservatoire) dünya çapında isim yapmıştır."
    },
    açıklama: "İşletme, mühendislik ve sanat alanlarında uygulamalı, proje tabanlı eğitim veren dev bir kurumdur."
  },
  "Saxion University of Applied Sciences": {
    ülke: "Hollanda",
    şehir: "Enschede / Deventer",
    sıralama: "Teknik Uygulamalı Bilimlerde Öncü.",
    burs: {
      "üniversite_bursları": "Saxion Talent Scholarship ve Holland Scholarship gibi çeşitli kademeli indirimler sunar.",
      "devlet_bursları": "NL Scholarship ve uluslararası teknoloji transferi fonları mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Yazılım, oyun tasarımı ve tekstil mühendisliğinde yabancı öğrenci sayısı çok fazladır.",
      "ekstra_notlar": "Uluslararası öğrenciler için barınma desteği ve kariyer danışmanlığı çok gelişmiştir."
    },
    açıklama: "Yenilikçi teknolojiler ve sürdürülebilir işletme yönetimi üzerine pratik eğitim veren modern bir okuldur."
  },
  "Fontys University of Applied Sciences": {
    ülke: "Hollanda",
    şehir: "Eindhoven / Venlo",
    sıralama: "Avrupa'nın En Büyük Uygulamalı Bilimler Okullarından Biri.",
    burs: {
      "üniversite_bursları": "Fontys Holland Scholarship ve program bazlı başarı teşvikleri mevcuttur.",
      "devlet_bursları": "Lojistik ve mühendislik projeleri için sanayi ortaklı devlet fonları sunulur.",
      "yabancı_öğrenci_kabulü": "Evet – Eindhoven (High Tech Campus) ile olan bağı sayesinde staj imkanları mükemmeldir.",
      "ekstra_notlar": "Sektörel projelerle eğitim veren, sanayi ile iç içe bir yapıya sahiptir."
    },
    açıklama: "Bilişim teknolojileri, lojistik ve sanat eğitimi alanlarında Hollanda'nın en büyüklerindendir."
  },
  "The Hague University of Applied Sciences (THUAS)": {
    ülke: "Hollanda",
    şehir: "Lahey (Den Haag)",
    sıralama: "Uluslararası Hukuk ve Güvenlikte Ünlü.",
    burs: {
      "üniversite_bursları": "World Citizen Talent Scholarship (okul ücretinin bir kısmını karşılar) programı bulunur.",
      "devlet_bursları": "NL Scholarship ve kamu yönetimi projeleri için özel fonlar mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – 140'tan fazla ülkeden gelen öğrencisiyle tam bir kültürel çeşitlilik sunar.",
      "ekstra_notlar": "BM ve uluslararası mahkemelerin bulunduğu Lahey şehrinde, siyaset ile iç içe bir eğitim verir."
    },
    açıklama: "Uluslararası işletme, güvenlik yönetimi ve kamu politikaları alanında uzmanlaşmış dinamik bir okuldur."
  },
  "Avans University of Applied Sciences": {
    ülke: "Hollanda",
    şehir: "Breda / Tilburg",
    sıralama: "Hollanda'nın En İyi Uygulamalı Bilimler Üniversitesi (Keuzegids).",
    burs: {
      "üniversite_bursları": "Liyakat bazlı indirimler ve NL Scholarship programı uygulanmaktadır.",
      "devlet_bursları": "Erasmus+ ve bölgesel kalkınma fonları üzerinden destekler sunulur.",
      "yabancı_öğrenci_kabulü": "Evet – Kalite standartları çok yüksektir ve yabancı öğrenciler için yoğun destek birimleri vardır.",
      "ekstra_notlar": "Yıllardır üst üste Hollanda'nın en kaliteli uygulamalı bilimler okulu seçilmektedir."
    },
    açıklama: "Çevre bilimleri, mühendislik ve yaratıcı endüstrilerde yüksek kaliteli pratik eğitim sunar."
  },
  "Zuyd University of Applied Sciences": {
    ülke: "Hollanda",
    şehir: "Maastricht",
    sıralama: "Uluslararası İşletme ve Otelcilikte Güçlü.",
    burs: {
      "üniversite_bursları": "Zuyd Excellence Scholarship (yıllık 3.600€'ya kadar destek) sunulur.",
      "devlet_bursları": "NL Scholarship ve sınır ötesi (Almanya/Belçika) eğitim iş birliği fonları mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Avrupa'nın kalbinde yer almasıyla çok dilli bir ortam sağlar.",
      "ekstra_notlar": "Otelcilik (Hotel Management School Maastricht) alanında dünya çapında üne sahiptir."
    },
    açıklama: "Müzik, görsel sanatlar ve uluslararası otelcilik alanında uzmanlaşmış köklü bir okuldur."
  },
  "Windesheim University of Applied Sciences": {
    ülke: "Hollanda",
    şehir: "Zwolle",
    sıralama: "Uygulamalı Bilimler Sıralamasında İlk 3'tedir.",
    burs: {
      "üniversite_bursları": "Liyakat bazlı küçük ölçekli başarı ödülleri ve NL Scholarship imkanı mevcuttur.",
      "devlet_bursları": "Sürdürülebilir kalkınma ve eğitim bilimleri projeleri için devlet destekleri bulunur.",
      "yabancı_öğrenci_kabulü": "Evet – 'Global Project & Change Management' gibi programlar tamamen İngilizcedir.",
      "ekstra_notlar": "Sürdürülebilirlik ve sosyal inovasyon konularında Hollanda'nın en öncü okuludur."
    },
    açıklama: "Sosyal sorumluluk, eğitim ve işletme alanlarında sürdürülebilirlik odaklı pratik eğitim verir."
  },
  "University of Twente": {
    ülke: "Hollanda",
    şehir: "Enschede",
    sıralama: "Dünya 210.",
    burs: {
      "üniversite_bursları": "University of Twente Scholarship (UTS) yıllık 3.000€ ile 22.000€ arası destek sağlar.",
      "devlet_bursları": "Kipaji Scholarship ve NL Scholarship programları uluslararası öğrencilere açıktır.",
      "yabancı_öğrenci_kabulü": "Evet – Kampüs odaklı yapısı sayesinde yabancı öğrencilerin entegrasyonu çok yüksektir.",
      "ekstra_notlar": "Teknoloji ve sosyal bilimleri birleştiren disiplinler arası projeleriyle bilinir."
    },
    açıklama: "Dijital teknolojiler ve kamu yönetimi alanında uzmanlaşmış, Hollanda'nın tek 'kampüs üniversitesi' olan teknoloji devidir."
  },
  "Vrije Universiteit Amsterdam": {
    ülke: "Hollanda",
    şehir: "Amsterdam",
    sıralama: "Dünya 207.",
    burs: {
      "üniversite_bursları": "VU Fellowship Programme (VUFP) üstün başarılı öğrencilere tam okul ücreti muafiyeti sağlar.",
      "devlet_bursları": "NL Scholarship ve sosyal sorumluluk projeleri bazlı fonlar mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Amsterdam'ın iş merkezinde yer alması staj imkanlarını artırır.",
      "ekstra_notlar": "Toplumsal değerlere ve sürdürülebilirliğe önem veren bir araştırma kültürü vardır."
    },
    açıklama: "İnsan bilimleri, hukuk ve yaşam bilimlerinde Hollanda'nın en kapsayıcı ve toplum odaklı araştırma üniversitesidir."
  },
  "Nyenrode Business Universiteit": {
    ülke: "Hollanda",
    şehir: "Breukelen / Amsterdam",
    sıralama: "Avrupa İşletme Okulları 41.",
    burs: {
      "üniversite_bursları": "Liyakat bazlı okul içi burslar ve kurumsal liderlik fonları sunulur.",
      "devlet_bursları": "İş dünyası dernekleri tarafından desteklenen özel girişimcilik bursları mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – GMAT puanı ve mülakatla seçkin bir öğrenci kitlesi kabul edilir.",
      "ekstra_notlar": "Hollanda'nın tek özel araştırma üniversitesidir ve mezun ağı CEO'larla doludur."
    },
    açıklama: "İşletme, muhasebe ve yönetim alanında Hollanda'nın en prestijli ve köklü iş okuludur."
  },
  "Amsterdam University of the Arts": {
    ülke: "Hollanda",
    şehir: "Amsterdam",
    sıralama: "Sahne Sanatları Dünya 22.",
    burs: {
      "üniversite_bursları": "AHK Talent Grant ve yaratıcı sanatlar öğrencileri için başarı teşvikleri bulunur.",
      "devlet_bursları": "Kültür Bakanlığı ve NL Scholarship üzerinden sanatsal fonlar mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Konservatuvar ve film akademisi bölümleri çok seçicidir.",
      "ekstra_notlar": "Hollanda'nın en büyük ve en prestijli sanat eğitimi birleşimidir."
    },
    açıklama: "Müzik, dans ve sinema alanında Avrupa'nın en iyi yeteneklerini yetiştiren bir sanat merkezidir."
  },
  "The Hague University of Applied Sciences": {
    ülke: "Hollanda",
    şehir: "Lahey",
    sıralama: "Uygulamalı Bilimler Hollanda 12.",
    burs: {
      "üniversite_bursları": "World Citizen Talent Scholarship (yıllık 5.000€ indirim) programı sunar.",
      "devlet_bursları": "Kamu politikası ve diplomasi projeleri için hükümet destekleri bulunur.",
      "yabancı_öğrenci_kabulü": "Evet – 140 ülkeden gelen öğrencisiyle çok kültürlü bir ortam sunar.",
      "ekstra_notlar": "BM ve uluslararası mahkemelerin bulunduğu şehirde diplomasiyle iç içedir."
    },
    açıklama: "Siyaset bilimi ve uluslararası güvenlik yönetimi alanında uzmanlaşmış, pratik odaklı bir okuldur."
  },
  "Avans University of Applied Sciences": {
    ülke: "Hollanda",
    şehir: "Breda / Tilburg",
    sıralama: "Hollanda En İyi Uygulamalı Bilimler 1.",
    burs: {
      "üniversite_bursları": "Liyakat bazlı başarı ödülleri ve NL Scholarship programı geçerlidir.",
      "devlet_bursları": "Sürdürülebilir kalkınma projeleri için bölgesel fonlar mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Kalite standartları sebebiyle yabancı öğrenci danışmanlığı çok güçlüdür.",
      "ekstra_notlar": "Yıllardır üst üste Hollanda'nın en kaliteli uygulamalı bilimler okulu seçilmektedir."
    },
    açıklama: "Mühendislik, çevre bilimleri ve işletme alanında yüksek kaliteli pratik eğitim sunan bir liderdir."
  },
  "Wageningen University & Research": {
    ülke: "Hollanda",
    şehir: "Wageningen",
    sıralama: "Dünya 151 (Tarımda Dünya 1.)",
    burs: {
      "üniversite_bursları": "Africa Scholarship Programme ve Master Mind bursları sunulmaktadır.",
      "devlet_bursları": "Gıda güvenliği üzerine Hollanda hükümeti destekli özel fonlar yaygındır.",
      "yabancı_öğrenci_kabulü": "Evet – Dünyanın her yerinden çevre bilimcileri ve gıda mühendislerini kabul eder.",
      "ekstra_notlar": "Sürdürülebilirlik odaklı 'Food Valley' bölgesinin merkezinde yer alır."
    },
    açıklama: "Tarım, gıda üretimi ve çevre koruma alanlarında tartışmasız dünyanın en iyi ihtisas üniversitesidir."
  },
  "Saxion University of Applied Sciences": {
    ülke: "Hollanda",
    şehir: "Enschede",
    sıralama: "Uygulamalı Bilimler Hollanda 15.",
    burs: {
      "üniversite_bursları": "Saxion Talent Scholarship (2.500€ - 5.000€ arası indirim) sunar.",
      "devlet_bursları": "NL Scholarship ve uluslararası teknoloji transferi fonları mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Yazılım ve oyun tasarımı bölümleri yabancı öğrencilerin favorisidir.",
      "ekstra_notlar": "Öğrenci konaklaması ve yerleşme konusunda en iyi desteği veren okullardan biridir."
    },
    açıklama: "Oyun teknolojileri ve tekstil mühendisliği üzerine pratik eğitim veren yenilikçi bir teknoloji okuludur."
  },
  "Codarts University for the Arts": {
    ülke: "Hollanda",
    şehir: "Rotterdam",
    sıralama: "Sanat Alanında Dünya 50-100.",
    burs: {
      "üniversite_bursları": "Codarts Scholarship ve üstün yetenekli müzisyenler için özel fonlar bulunur.",
      "devlet_bursları": "Sanat ve sahne sanatları üzerine devlet teşvikli başarı bursları mevcuttur.",
      "yabancı_öğrenci_kabulü": "Evet – Caz, sirk sanatları ve modern dans bölümleri için küresel bir merkezdir.",
      "ekstra_notlar": "Dünyanın en iyi sirk sanatları ve dünya müziği bölümlerinden birine sahiptir."
    },
    açıklama: "Modern dans ve müzikte Avrupa'nın en yaratıcı ve teknik açıdan en zorlayıcı sanat okullarından biridir."
  },
  "Gerrit Rietveld Academie": {
    ülke: "Hollanda",
    şehir: "Amsterdam",
    sıralama: "Sanat ve Tasarım Dünya 100-150.",
    burs: {
      "üniversite_bursları": "NL Scholarship ve liyakat bazlı küçük ölçekli teşvikler mevcuttur.",
      "devlet_bursları": "Görsel sanatlar projeleri için Hollanda Sanat Vakfı destekleri sunulur.",
      "yabancı_öğrenci_kabulü": "Evet – Kabul süreci tamamen portfolyo ve sanatsal bakış açısına dayalıdır.",
      "ekstra_notlar": "Öğrencilerinin %45'inden fazlası yabancı uyrukludur; tam bir sanat kolonisi gibidir."
    },
    açıklama: "Bağımsız sanat ve kavramsal tasarım alanında Hollanda'nın en ikonik ve özgürlükçü sanat akademisidir."
  }
};