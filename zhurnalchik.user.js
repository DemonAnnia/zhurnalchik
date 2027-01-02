// ==UserScript==
// @name         Журнальчик для МЭШ
// @namespace    zhurnalchik
// @version      0.76.0
// @description  Отметки, «Н», ДЗ и подсчёт отметок за четверть прямо в журнале МЭШ. Быстро и без лишних окон. Неофициальное расширение.
// @license      Все права защищены
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAYAAABS3GwHAAA5WElEQVR4Xu2dCZwU1bX/f/dWVW+zDwwwiDCsCiiCAypKBJeoUaPm6YBLfKKIRo1G/btG8x/m+dSIGqJJXEhQTHwuTEw0f0PyXEHcFXdQkU222WD26e7prqr7/5xbVbPBzHTPdPfMQH0/tgxDd9Xtuufce+6555wLuLi4uLgcmLCB9bUFQ/EihvWT2ezKPIY5c2TzG8vWDrDvcWCSnl8o5DdftQqrh1QJrCgyLQlk1u9d9oEQDLPfVFEkFPf57KdQ38r+FSkfyNT++UgFmz17lbJ6zhwTjJkAdGrnpKKvPOGcMcMUPVwgmDFSGGY2YzwAJvz983u4tEOwkBBmkCm8lgllm6Fiq69mV/n6UhZpeV+x4LNXreKrV88xUjEzpFzjusYW/NUnSIEnRl5Ume/xsRME2HFMmCcypowChJ+pPjCuAUwBY7yb67r0B4QwAWFAmFEIPUymT0gI43sw/rqAucaEf9WWZRkVTltnz35TTbYi9B8FoCmwlBn05cddtCFTBAafzQXOEEI/hatpOVzxwNRD8uFBPkhB9qMQAiIVI4VLIhCMMeo1MDlqyf80cNUPYTTDiIb2MK78r2ni396G6N/Xlw5tlHdtIxuJph8oAC1swVDCzFGXbPF5lMyLwfm1XPUfTq0TJPRG1BSAyQBOj856CKwftN2l5whr4SvkD7JvmaJxpgbkACeM0GemyR7GzqpnNv57QjOZRihJ/GDXt0JUtEJB6Vw56o9ZUHm6yr13c9U31TQiEHrQFIzRqoi7wn6gQBM6TCYEY2qAM8VDA+Bnuhm5Y/OyISut2aBVZhJB3ymAPa2NWLAt18fSfsO55xKaH009aLRMkS4HLraJy9WAQmph6pGnwg1NN+4oHVmdSJOobxTAFv4xl+2ariiBZYoamGI015K3hwZ7d0Xr0opcOQOKN5sb0eAXhhlcsPmJ4R8nSglSL2zk0y9lxphLK3+kKmmvc65N0ZtrdWtR5Aq/SwdsuSAZ4Yo2hWRm7PyKU0mGyEvU2+eV2hmAGrz6BH3s/PKzFY//OQjhE0bEAGPuJpdL9whhMMWjCMaCZjh0waY/D/uHI1Pdf3jfpGwGKCKzZ/UJ+rjLKk5RNP/zEIZPGM200eUKv0tsMKaQzDBhBrg38NyYy8pPIpmSstVDUjMD2Cv3MZdVTVe59hoYsizh5ylTQJf9CGGaTPFyAVFtRqM/3LR8yCc99Q4lXwCLizlKi8wRC2pzOWOlUNQsYZLZ4wq/Sw9hnAuz2WDck8sUXjppQW0uSueaUtbiJO4PxIdgResnM9qp9Yvw44ons8CMBnUZv+Di0iu4YkabdMWTOaZZhB+nLbWi9YvIoonLqonrzXFjmz7jL6uYz73ZTxrNdQZzbX6XBCKEMBRvpqKH6y7Z9OTQP8frHk2eAthb1+MuLRsMxfMZ51q+0JtFX7k6rbDzBD55l+4RFOmQZIQwmeplQo/sZCHvtA3PZOzBIiu0JpY799qP2jW0qV31S1XLGm5GqsnuT5npQ5FC3BZ4GUhkWi+X1EHPn1Z6bfvBjgBKHIxxYYQN7ssdoaP2DrDMG1Ace15BcsZEOfozs+CyXaNU5vmSMZ4OQa7a5AewOQ87agChiJBC7/cweDTAqzGoSV71uFjoJtAcFYhEBUIRQOGAz8Og2UMgDUoJxARTmBB6ozCUyZuWD9ruyGB390jODLDeUiyVqT9XPJkZRqROZ2DJuZcNCT6pV1PYCi8cmsMxZ4wHxxyiYcwwBXnZHMNyOAK+5Oi8S3uCYYHyGhOVtSa2lBt4/5soPt8SRUUNbf0AaT4mlSBBMwIXQjcUT3aGEa77GYA7HBnsjiRIA00/TIy6pCZbU6LfMsUzBGaUNDFpYy+NLuGIQDgKTBurYuFpAcyZ4kFOehK+nkuPqWkUWPVFBH/8dxCfbtLh06xZweh2nI4JE1zjQm+uiJqeQ79/KqfWSrHsOt848aNyMRSUQPco0dOYljZERJtI5ZMq/PVBgXHDFVx5egDnzfLBY38rmmXp4UrfGD2KmJ6jS6Kg508jPP1JgxQNSD851oszjvLi+bfCWLoyiC0VBjL8CVECDiNick/6UDXSdAqAFY4sdvV9Eq0AJGNOVOd5nCvCgFyNJ0UB6KHSqHLyVA2/uSITQ7Kt25DQOyaRa/P3HR09bzLYX0AOUBef6MOpR3pw/eP1eOPzqFSOBMwEJuMqbbGeJxXAkkVqRqcrjgQPitaUM+aK6iyu65sZ13IhopSymOD7WCNKXZPAWTO9+O0VGXIq1Q1AUdyRvr8jZ2YDUBVrzXbD0ga8/EEzstJ6rQSkANw0orsV5I359gnW0J0ZlNiRmVIbSeWajWmM8xzL85NoJWsV/uMP1/DwzyzhJ28PPdCEa5pLwqE+or6iPqPF8O+uysDxh2moCwo5sPUCLkwdnCuDDFFzpLyOLZOd0bvbdaCwbK10cjFuHqV4sihlncIeevF99obmElrwjs1X8NDPMuFRLeF3I4sGHtRn1Hfknn7oqkzprSPXdW/sBQGhc08mA6JH0xNxZDIlCjCmptBez/NxdMPEunotyI5UOMOSKzIwNJu7wj/AcZSA+vI3CzNk30q56em42SJ0lgy2yuS+SegMUGqXNQHHaGFE6Tsk9Ppk39M0ee4sL6ZP0KzFbkLv4NIXUB9SXx51iIbzZnlR3ySg9FABSOZI9sDFaPouLTKZfAWwtp9nFwsVQuQLIYs9JJSoDuTncFx1RkDOBD18Ri79EOmqEZB9OySbyZ38niJlT2BIaznNzkMjEj5+7qwm5WU+xxuaKGjR1BgSOG26FwVDFfmw3NF//4H6kvqU+pb6mPqa+rxnyGppaeOGde/mj2cfgMpUAZAx1/uglAHFAtXfeYU3O4vJZP7Yg5IsOh/TLS8Pw8yJWos/OeHa69Kn0B4B7dvOmuTBM2+Gexq8yKj8IgOyPEalBqC5qy8VgwIUcxRNZlYBKymgXa5tPeMWhaM7azwy54XT5eMxVGjbUJY9bLd1QFeIGMCwHIbjJmpWpKcr/fsd5AKlvj12oibjtmiTkzYyuxS4jtjixhg8kbrunardKAClmJWYKAXGnfaQ14iIbESCWbrgGuUnt723EArjesQMrXkqgw8/jjMSfqrjGasC0PsV0hsfmKJCGFQwmG7BqIQkohGBgqEqBmdZku9EfbrsR9jCOyiLY2SegsraKDQvedOT9x07UwC7KSXmyKPvLeSqZ4HeGDnZNMVwUyj0GS7siIdWTBi0mg9VgG16UbOvEPPwT+FCXNHA/YOAtFHg2RPAFK1FiUwDGJxlG4WWXrjsZzhdSn9SWAuFVHcdyNB79qUATjvEyGMX/5oryo2RqKKFwxEEfAo0Te1+o0KqbOxqS+80DQPBxhD0mj1IC2yBWvsNeP4s8MAwcESgC2CYE+tDewGuAuyXkDuUDJe8LEUOesnu5g4KYB9BtGoOH6l//LSiBuY11tdiwtg8/ZTZ0/iEMXksO8sPTeXdiHece3kCCIUj2Flehw8+2YY3392EcF0ZvNGVEMNPgppTAMMIIdsOb07mlOjStzh9OyiT4oJoVzi5KtBeAej8rZISc+Sx/kcVLWNeU2NtdP68GeqCC49RszN80A1TNirhEiiTWRhmTB2Js089DGu/2IGSJa9i+/bd8O96A6bvTIDnQuGxzyouAxuaBVLR260KUFSkoKTEGDHzvnNULXBFfV2tfvlFR6nXL5zNGpsiqK0PWdqYpLh60vygsE7KmT5lBJYUn4Vrf/UiKsp3Qyt/B8g63TX8XRJOqzOxtNSkMiaKwhY1NoXEyT8Yz66ZP4vVNzTDME0oCgfnDJyO+EjCi65N96AXKdu40YNxx3UnQvH4YDTugtmwRXqJXFwSia0AsqKWGL19c6Ew2RRNNXHRuYV0+BZMYUqhTyWqqqCuIYSZhQU4/ugxaGoKA43brD0CSSomR5cDAUsBCsukf9FU+Im6qbHxBYONCWPyEA5HofTVjpOwZoSZ0wvAVQ1mU5l9sJqLS+KwFCA9Xw6pKuf5Ud3E6JGD4PepMPvQ3SI3v6IGCkbkIC3ghaE3A0aXu9ouLnFjKcCQ9VIBBIRGx9HQyJts91MsUKNU2gtndox4EiJMXQ5sLAWovFoa+SZQo6gK9tQ0iUiUTiFNre3fDtrsUhj21AQRieh0hCCdk3Ng95ZLwrEXwavkhYUp1mncwIZNVUpdfUgKYF9ZQTQTqQrH+g0VCAbDUPw5YK4CuCQYSwFWL7LSD1S8oXIjWLmnib22ZoPISPPKza9UY5pChlzsrm7C629vlEnv8A9t4wbtw5nJZb/CngGYoMMFvl99S7kAnvEF0tmyZ983Pl+/C7nZfui6mbKZgISf9gQCfg1/ePIdbNxSCV9aBljmOLhrAJdE0zGqnplBUawgUl7faKi33fOy8dk6UoKATEaRQWt0ZquZ+Jc8IhlAwO+RC98HH1uFF1Z+iXSfAMuZAiWQBxg9PgvNxWWftIZClJSYQDHf/umtuw46+t4LfF7fyl2VQf81t7+gL7jwKOWMkyaxjDQfVI0nZWOMTK1I1MAXX+/EY395H+99/D3SvAZY9kSoQwohaiMAc3eCXRJLh2jQEhkOsbN07qoRM+46zetLeypiqgVLlr6N51781Bg/Ok/kyNmg63Qs0YNK0KFwFDvK6vDd5gqEQ2GkBzxgOUdAGTbTzhJL7BdPBM6s5dAfXMfxMNDbnwj2zgeQqY9Fyo6PfvVW3ozFMwMe44Y0v3Zpdb2e9/bachhyUdyFNAoBI0oV6eKTWMrwItPH6w8gPW80eO7h4BkFtt2f+oV4Z5imKU3Afe2VkEDR85ExU321g94NA739iaaTjLBSg6JDq0pvKQdwa37hA/d7AvqZmqZMhDCzmAAl5raXcEG7VaYpFM3D0o+8gFF6l5DHIMTmsuEKBPeBBfJlEozMKTYpOpQ+LotmJPq7xwUJDrWDBNuRbcMw0ByR9Y/g8WhQFEXGMRHW+yl3uX8kLw/09ieLznOCS0upuApDUSkvK527G8DyWBpRLAR/5sq6sxmj41DjyAmmbTfSIdrtNXVKEUtGTd0eQcLjCPI3Gzbirbc/xEcff4ZtO3aismq3VIC8vMEYOeIgzJg+FbNnHY1DJoxtUYS+VoKB3v5k0k1SPBMohaUIsxcps2nLYMhkAcqS70jlJEYhFcvnb83wqAEGTodyxaEAso68Uw3CPu6lH+AIz7ffbcLDjzyBl1e+hpraOin0mmaN+sS27bvwwYdrseJv/w+DcrJxxo9OxrVXXYoJ48e0E8BUM9Dbn2xiKItCMIHV0Fd32RqrNLp20aMmVCeb2TFfYkAaSrFZS6mCTBwS8L+9tBI3//K/UbW7GhnpacjJzpJNIJvfWUgqilcue6JRHY1NTVj+9Ar872urcP89v8LZZ54i1wa0bkglA739qSC1PTKAoJGThP/xPz2Ny6+6GcFgCLk5WdIFTIJFL3oPKQClSzQ2BhGNRjFsaB5GjRyBwbk5qKiswuVX/R8sfeJ/pPA764JUMNDbnypcBdgHjtnw8r9ewy+L70Ug4Jfmjq4bey3FyeMTCjXjyGmH4+/PL8Pbr/8dq199AS+uWIYfnjhbzgq//L/3ymvRWiAVSjDQ259KXAXoAAkPLcY3bd6KG25ZBE3zdCq4JNDBUBiHTz4ULzz7Rxw9Y5pUloDfjyOmTMazy3+POT+YKc2im26/C5u3fC+vnUwlGOjtTzWuAuwDEtIlv/sTKiqq4PN5uhRYChm/4bqFcm1Agu6sC+hnzaPhphuuRGZmBnbtKpeL6FRslg309qcSVwHaICj/mXM5+pPJkpGRLs2ezpQkquvIyspA4bQpVvi2SmnUljuXfqbfTZk8CTk52fD7ffjHy69g46at8h4dd2ETwUBvf1/gKkAbDCo5B+DVN9agpqYWqtq1k8yqaU+BgZ3vVFNFDUs5VOyprsWbb70r70GL6EQz0NvfF7gK0AbHTfnBh590uwnnCHVdXT0+/PhTOerreqsJRD/T7z77Yh0qK6vkIpq8ybSBRjj7B4lkoLe/L3AVwMZyZ1I5PhO7yiuhqXTQTffhF1TU94HfPo7qmlop5I4JRD+T6/Tu+x5qMaM0VcP323fKe1i73t1fP1YGevv7ClcBOhBpjqCqao8cobsTUDJ9yLbf8N1mnDN3Af7fylexs6wc5eWVeOW11Tj3goX4aO3nSEsLtGxK0bXpHslioLc/1cS4E+zSGaQE5Pr8+pvvcNmVNyIrK1OO7vX1DdANQwq/45rsjwz09vcWdwboAEV1DhqUA8M0YnZZOjOBz+eTZg/tCns8HqQFLOEnLPPKkNemeySLgd7+VOMqgI1jk5PpM3zYUOhRaxEbK05YhBMS3dE7JBfJUR3D84e2mFfxXL87Bnr7+wpXAdpgJfsAxx4zvVv7vzPaBsh1hP6Nrk0490okA739fYGrAG2gOkjESSfMQnZ2lnRlJgraUKNrnjRnlrykc69EMtDb3xe4CtAGcmmSKTNubAHOO+d01Nc3drsZFgu0CUaLYromXdtaFCf+0Q/09vcFie+F/QAyVa6/diEOHpGPcDjcq4wuCnsIhcMYMSIf1/98YY9Nq3gY6O1PJa4CdMCJ0zl4xHAsub9Exvu0TSmMB7qWzBswTDx0fwkOPni4FM5kpkgO9PanGlcB9oETt3/qybNxT8ltCIVCiEQi0pSJxTFkBcOpiESicgb59V2345STZ9sVI5L/yAd6+1NJ8ntjgOKM3lcu+CmWL/2tDGmmcAerJIoiX/QeJ/SBfnZ+TzNGdU2N/Myflz2MBfMvsHeCU/e4B3r7U4W7E9wFJNAkzD8+44eYPOkQ/Pb3f8RLL//vPpPiydShlEgK76HUyUv/cx6uu3oBxo4e1ZKemGoGevtTgasA3eCYE2NGj8TDD96Fq6+8BGve/hAf2mVRqqp2yzTJIf20LMpAb3+ycRUgBiwhsiI3D50wTr4WXnahHPXJzqd/8dqFsRzaFqLqawZ6+5OJqwAxQsnvRNvSgmRi+P1WXSCiP5dGHOjtTxauAkjJbfnfPmh/Mnjb0oj7Ki7rlEZsqxStULpksrqyPe3b1nrfeNsf7/MZaBy4CuAko5BExlKUq+37bboLZtvX/kFP9xTiIdb7dtn+BDyfgcCBpwDUsVLo7aGYbPtgGGZ9ExCJAk4SPBW59WjgWWmA3wdZvrp1WI8pZdLZlKL6oQQtlJ1FabI2wxzhpxmgonK3VO6h9n2drLEuSdHz6S/EowDMshUWdTKJlzKgWEQbG7jHF7DtinhT/pJsHzidS62rbYAor4aorIYINluCTyfRO/nt5LKn2CCq9BDwgQ3JARuWC5adYQl/F3WvHUH7aO1n+GXxfdiydZvs7zGjR+HuRbdiRuERSSmV6JRfpBzlOxYtxpYt26QCkCv27pLbMP1Iq3pFpyN/ip5PfyIGBSjmKJrMrHMDpIB2KdVpUxcFoztrIM/IkBXU4xFqqpBrWmcLJNpYlk1hELvrYG7ZBVFVYwk9bU7R7iydR4zWBW2L8WsKiIYmqTDYvFMqAi8YDjY4a59K4IzAaz/9Ev9x/kI0NgXh9/nk5T5e+7lMnVyyuBhzz/1xS6ZYd6ZUdzgh2JQU//xf/4Ebby1BKBSWCTrEh2s/x7nnL5TV6qZNPWzfZliKnk9/oxsFKOagU2NKgXGnPeQ1IiIbkWCWLrjGmNJOEYRQGNcjZmjNUxk8/1iFKVp81aG5Kk+BZIoPTFEhDMqbjVeBOsG+jLlpB8xvtwEU92+bOPIe9O+dLYRJf0lBqAo0FcMt2wOjsgb8kFHgYw9q10RndCUluOveJWhoaEROTmtYNdUZos2yq667XRbduvbqy2SDe7MuoAR7xd6RfviRZSi5ewm8Xo+8l0kl5gFkZ2WgpqYOd/36Ifz12aUtyTMtipei59Mf6UwB7GG7xBx59L2FXPUs0BsjJ5umGG4KhT7DxV6ntpgwOGCEKsA2v6TZV4h5+KdQXjpTg/sHAWmjwLMnIG4l6gwGmN98bwm/RwU01ZplYq3K0FY57M+aX20Gojr4oaPa3ZWEqnL3Hny1/lsEAgGrnqg9VNC+gUphFAE/7ixZjLLyStxdcmtL2IITWhELTsYZuWLJ9Llz0X14ZOlTyMxMl7Nu27pD1AbKW/5q3TfYs6cGeYNz23uJUvh8+hv7UgBHaMXIYxf/mivKjZGoooXDEQR8ijy/t1vrRPZ47Pa/PH3SMBBsDEGv2YO0wBaotd+A58+yTosRPayiYJtSoqIa5nfbAa8Wn+DvC0eavZq8JsvNlGZRW2WiCtJcxvvv/QzolE1SEkqe/8PSp/DNtxvxf++4EVOnTJJ3I8F14ousQ0NsY8xWwlZzx4pH+vSzr1ByzxJZcIuu2VVGGrWn3YiU6ufTreCkng4KIBiKFzGsmsNH6h8/raiBeY31tZgwNk8/ZfY0PmFMHsvO8kNTeTfiHec3FUAoHMHO8jp88Mk2vPnuJoTryuCNroQYfhLUnAIAoR4/HbGjssef7Q6xvcJSABsSwMGDcnHY5EPwxqp39plZ5ghpdlYm3lzzLj4+7wtcfcV/4qorLkFWZka7Wzr+fMtcscouErV19Xjk8afw2B//jIamJnmtzqrNkaI0NDbhuJkzZFJ+x/2LVD6f/kZ7BSDhLykxRx7rf1TRMuY1NdZG58+boS648Bg1O8MnjzI1yG0Yq+kQK9IryTBj6kicfephWPvFDpQseRXbt++Gf9cbMH1nAjw3/vuSsBgmzPpGa7GbyHbTtShEoqEJnCo/kB3exp6/87ZfyHghCocmm3xfOcAksJkZGTJZ/t4Hfo+/vfRvnH7qCfJ0GQq+8/u8LQJPQhsKN0sz5p//eg0rX3kTGzZsQnp6GjIz0rsQfi7bQMV777z1Onm9dmuOFD6f/kirAhQVKSgpMUbMvO8cVQtcUV9Xq19+0VHq9Qtns8amCGrrQ1ZntN8YTRgkT0Hb1Jk+ZQSWFJ+Fa3/1IirKd0MrfwfIOj3xnqEk4MTdHDn1cDzx+G+w8OqbQOajz+fdp5CSEnCFIzsrC99v244HHnocf3zyWeQPy0P+sKEYcVC+bOWOnWUoK6+Q64a6+gakBfxydiFh7izBnkb+cLgZPq8Hf3r0AVmynWKakrUHMRBpVYDSUnlGsFK2dVFjU0ic/IPx7Jr5s1h9Q7M8uyvZx/tYM7s9vdeHMG70YNxx3Ym4YdE/YDTugsm3AMqR8T1jspsVDp6RBrMx3Lr4TQTUYNMAT0+zvERtXLcUd0OCfcpJx+OZ5X/A/IU3yPyAzqpNWzFEhqwlRC5TKqi1fccubNm6vSUxnxJsKMyCSi7S6TPk/emqwC69t76hEYNzc/Hk0t9I88c5MqnVXuub59OfsDM0yN0JMXr75kJhsimaauKicwup1jdMKhkep0nfW6jz6hpCmFlYgOOPHoOmpjDQuM3aI5DEvsCWajWSjl2N2SEVO1QKfeTQfb7f8s4YUvD+vmIZDps8EXuqa+RA0tnzJEUg4SdkYa20gBzl6UU/0+8Iek9nZRvp2nQPqkQ95bBJ0ve/T+FvQ188n/6CpQCFZXIHyFT4ibqpsfEFg40JY/IQDkelj7lPEFZHzpxeAK5qMJvKIPRwfE2xZV5uXo0bYYU6SI3ohTI4n22Oymu2LID3cU3HRXnYpEOkIF50/k+k+RKJRqU7tCsnsePm7HgeWafQQeOKIq9N9/jp+T+R95w0cYK1V2CfZtmOPn4+/QFLutPz5ZCqcp4f1U2MHjkIfp8qXXZ9BXkRo1EDBSNykBbwwtCbAaO5Z82h9eqho8Anj7Fmkahd76clEK4bpAPGlhb6LCW2HzbG2gPo5hE5h+PRyZKPPXwfHvvdfRiUmyvTK+mzJJi92Qmmz0rhNiGvSR6opb9fjEcf/rX0DMnD8robxPrw+fQ11hpgyHrHy6zRyEOd1ptOSRTUKJVCFCiEgS5Kh2j3BOskC7lzy7LSYW7ZCVFVC0R0KwTCCY5rFxXq7BALyIA53QQ0BWxoLviYg+xQiNhCNpygOHq25593Fo47ZrrctX12xUsyvTIjPQBVpXqhdNhG69GrnUF9Y8X3W2cS0IhP7tMrF16MX1y9QC6cnYK8MS14+/j59CWWAlRezejwaxOoUVQFe2qaRCRqyvOv+gw5OjLsqQkiEtHBmRdQvD1vjh3ARjE8yuAsiD31coNM7Km1guEoPIJezmkvNGraIRAs4AUblAU2bJDc+JLYsTOx4mxukUlDJVfo/ODzi87B0ieexmtvvC0P0aCFLnmLnOR6OQi1CUt2Fssk9OTdoZItQ4fk4cenn4wrFlyMI6ceJpuz12I3Fvr4+fQVthdoldWnplincQMbNlUpdfUhZGX65LE7vTGZewp1tqpwrN9QgWAwDMU/DKw3CkDYI51cvA7KlC85ulNaY1MYgur2h+0YJPLBez1gaT4ZFh1vOHRnOOcO0PcrnHY4Hv/dffL0yH+9sgrvvv8RPv18nTyeiU6eceJ8pFDbpkx6ejpyc7Ix9YjDZJ3RH50yR0aZEs6o3+PTZ/rB80k1lgKsXmQAJYCKN1TdCFbuafa/tmaDmD93BttdE5Q7v6mEzAAKudhd3YTX394In4eh0T9UBstZ9GJmah9bYAm2zwNGr66+ZLsEkV7c3y6V7mxI0XchAb7mykvki+z49V9vkLFEu3dXoykYlO8hv//gwbk4bNKhmDRxvFQCBytfOUH+/X7wfFKJPQMwgeJi/n3JLeWjjlv8jC+QfvmyZ9/Xpx12kHr4xHzU1IbsdUHym2Zt1DAE/BoeePRNbNxSiZzsDDRljrPXADFEcMdCRyHubMHvvK+XQr8vHPucvrNcrCqKFOxZxx4lX93po9xE47xlPZBQ+sHzSQUdh3ZmBkWxgkh5faOh3nbPy8Zn63YhNzsAVbEWouQZsjossS/Hrx3we+TC98HHVuGFlV8i3SfAcqZACeQBRuKqNe9Fy0LYzhZz/kwBpPDWEautp06SnU9RnLTLSy/6mX7nnENA76XPOMnuSacPn08yaR1OS0pMoJhv//TWXQcdfe8FPq9v5a7KoP+a21/QF1x4lHLGSZNYRpoPqtb5Rk5voDijSNTAF1/vxGN/eR/vffw90rwGWPZEqEMKIWojAHNMoP2XtpXmXJJPB3uiRIZD7Cydu2rEjLtO8/rSnoqYasGSpW/juRc/NcaPzhM5cjboek0gZDpYfITCUewoq8N3mysQDoWRHvCA5RwBZdhMO0ssvuu5uMTC3oIqUx+LlB0f/eqtvBmLZwY8xg1pfu3S6no97+215XbgVRfSSHEt0Ya4Iy9pLUqmj9cfQHreaPDcw8EzCmy7v/ODqF1cekMnI3WpQdGhVaW3lAO4Nb/wgfs9Af1MTVMmQphZTIAOxG2vBYJ2q0xTKJqHpR95AaP0LiHdE7EtnbkCwX1ggXwrCYbR7ia5JK0Nn263XF1cekDnpkppKZVJYCgq5WWlc6mux/JYrl8sBH/myrqzGVOzhEmxN7HJv5PsIWi319RlpGUyPC8uLm3pxlZnAqWwFGH2ImU2bRkMmSxo13gvKicxCqlYPn9rhkcNMHDaVY1DAWTkgRNa0KZuj4tLEolxscoEVkNf3WVDBEmt0C561IRKNrtjusQ4A7SLw3FxSQ2p3eJ1celnuArgckDjKoDLAU2MawCXZCEX/jZ9Gn5+gOIqQB9B4c2Uv9s28YjyrwmrqJZLKnAVIMXIEZ+Sfew0xVA0LJXBr3mhcKs4r1WIwFWCVOAqQAoh4ZdmDgP++fVqrPjiFXy26xs0RUIYmT0M4waNxGUzfoJjRh0hd77td7skEVcBUoRTOToYDeOml+/HUx//Q470PtWq/lbVWI13tn6Kv331Gq6aeT4WnXIVOLi1uxLrXopL3LgKkAJkLVAIRAwd85+/E3/78hXkpQ9qMXfIJPIoKtI8fmkO3f3642hsbsKSs26VStIfChTsr7iGZpKxkogsm/62lb/B3796DUMzBsMwDflylIMSjXS7nv+wjMH4w3vP4YWvXpOfM3paDcOlW1wFSDIk5LS4feS95/Dou89jcFoOol1ktllzhYBH0fD4eyvk58kUckkO7pNNIiS8Klfwr2/W4PaVDyHTR6e2dJ/bQO8hr9BX5d9ha81OK4G+pSykSyJxFSBJkMDSyL+uYhOufOG/pNuT/P5tN746w0qiYNANHWUNe5LUQhfCVYAkQPY82e67m2pxyXO/RG2oHl5Fi7/UJGPwqft/HnRf4ipAgrGqWwg061Es/Gsx1lV8h3RvAEYcJgyZPLQgzvFnYtygg2ULXVdocnAVIIF09Pj88+u3kOPPavHuxAqZS43NQZx2yCxk+zOl8riu0OTgKkACcTw+j5LH573nMSgtO27hJ0FvjkYwNGMQfn7cBc4Jpi5JwlWABOF4fFZ+8xZui8Pj0xYnhy5sRHD/mTdh/OBREG5cUFI54BSAzIm2G1DyqKE47PN94Xh8viz/Lm6PT1vIa1QTqsftJ1yO8484zY4YPeC6KKUcME/XKb2oMC4FTVZgA5P2Nv1Obj91Vh+0C9p6fC5dcSfqQg098vjQfsGeYB0umHo67jjpCmsDTJ4BEDt9VTusr+6bCA6IWCAnEI1YvfkjvLHxQ2yu3glTGBiemYezJp2IH4w+UkZpxhOK7Hh8aGdXenzKv+vholdBXbgRxxVMxe/O+aWMDSI3aryeH6u6uZAV31MF6ehAXqDv9wrgCP/Ougr8/MV78MamDxGKhOWISxJDB8796YO/4YyJs7H4jBswPHNITErgeHxoNrn5Xw9Kj8/gHix6SdApJ+Dg7GF4ct5/I8ObBoNO6YmxGrVTeSwYjqKqJojGYAR0zFVPZrN4IcGn0vlUxjIvJ4CATxtwi/b9WgGkEDCgomE3zv3Ljfhk53oM8mchTfO1JKY4YQYrPv83vq7chBU/fRBjBx3c7nCKfeEsesnj84d3nuuxx0c3dWhcxbKiuzAqe3iLJylWaNQv292InZUNsmwl45ZplxoEIrohlY6U76AhGcgfnJ6aWyeI/XoN4GRf3fTyg1i7Yx2GpOXIBS9tMjmLX/qZ7Pi8tBx8XbkZ5//PzdhVXynXBp3F37R6fNbYHp+0mGJ82uJ4fEJ6szR7yPyhtjhZYbFSUd2EbWV18u1UW9VKs2xz7FmSf6b7yXPcANkOas9AYr9VALmIZByvbnwPf1/3OgYHsmU8fmdETR3Zvkysq9iIC/7nFhnGQJ/vqATtPT4ldoyPtYiOh3Yen6k/alGqWHDW6qGwju3l9S3plT1YwycE5740aFB7qF1EX7UnHvZbBXB4c+OHiOgRsBjciWSOkBJ8sP1LXPzsbahvbrKVwBLuzj0+3Ud4tqXV43NGG49P/F1RVdskz1WI4aulBGoHtYfaNVCIZw1A55cAWNSJgVnKgGIRbWzgHl/AruYc36gYeyHd7nGOH9pZVwlVUekA0u4/RKewmzpyA1lysTz/+Tvw9AW/hl/ztcwEzQn0+Py+hx4f+0BHNDRFoHDWb0ZaGieoPdSuGE+Q7XNiUIBijqLJzDo3QMp+l1KdNnVRMLqzBvKMDFlBPZ4FGVVMMK25M0YvSHfIy8SphxSGTGEM/1y/GleULsKT8+6SMwGZLbetvD9hHh8rSC52j09bTMNEVO/huclJhtpFs2Wsnqy+pBsFKOagU2NKgXGnPeQ1IiIbkWCWLrjGmNJOrIRQGNcjZmjNUxk8/1iFKVp81aG5Kk+BZIoPjEZswz6uNC4FasU6IV3ByOx8OarH6xlxlGDFF/+G3+PFH88rwSPvWlldPY3xMWyPz5+K/qtHHp+2OEcp9UechfhAoDMFsIftEnPk0fcWctWzQG+MnGyaYrgpFPoM39ukMGFwwAhVgG1+SbOvEPPwTzY6nanB/YOAtFHg2RMQtxLtgxPHHo3frnk6/lh8aQ4ZyA1k47nP/oXqYD0+2v6VTFyPJaurnbDa82Aw2ow/FZVgVsE0eW25F9FDaJfY71XRHKEd4/6x4KTZlhLefF5VKsFAYF8K4LRcjDx28a+5otwYiSpaOBxBwKfI83u7/W52THysyE0lw0CwMQS9Zg/SAlug1n4Dnj/LOi1G0GwQHzT60zQ8e+x0nDlxNv725atWPi4dvhEH5PVJ8wTw72/fRkDzWeuJON0b1JY9TbW484c/k6EOjhu1pzgWYnaGH9X1YSixjzNJh545tYtIoCWbNDoogGAoXsSwag4fqX/8tKIG5jXW12LC2Dz9lNnT+IQxeSw7yy93/7o2q7tVkfYIIBSOYGd5HT74ZBvefHcTwnVl8EZXQgw/CWpOAYBQjx4C2e6/+fHNWF+5CZurdyDdE5ACGA+kBJneNNm58Qp/i8dn2hm4syXGJ36PT7sZxR6iBmf7sbuuCQ2NUahq3y6GqU26LpCZ7pXtIuKUgj6hvQKQ8JeUmCOP9T+qaBnzmhpro/PnzVAXXHiMmp3hky4ugwJN4hwBu8WOJ5kxdSTOPvUwrP1iB0qWvIrt23fDv+sNmL4zAZ4b931pGibhzc/MwzMX3odzll+HqqZq+FV/3KVGehIxSiM/xfiQydNTj09XkBk0dkQuNnxfjaZQRJ7emfJzRqxKjzL8Is3vwdgR2XEH8fUlrQpQVKSgpMQYMfO+c1QtcEV9Xa1++UVHqdcvnM0amyKorQ9ZQU/WfwmHdCpomzrTp4zAkuKzcO2vXkRF+W5o5e8AWaf3aEiRdXVMA5OHjsMzFy7GuX++Hg2RoMy1pd3gZNE2xueJeXe1pEVS5Gki8WoKDi3IxY6KBtTUh+UgRTNVqqBBRlE4huamYcTQDGhqz9c1fUGrApSWyjOClbKtixqbQuLkH4xn18yfxeobmuUuJ33JZGJNl5ZqkbKNGz0Yd1x3Im5Y9A8Yjbtg8i2AcmSPmkAjMS06Zxx8mPTrz336/yCiR6HJRPXEK4GV02vF+CTC49MdJHSjD8rG8Dxd+uBlMFy8vt8eQJ41GQyX5oHPE4NHvR9it9pyd47evrnQ4MoUTTVw0bmFFDRvb/0nV/g7oqoK6hpCmFlYgOOPHoPXV30B8G2AmGq/Nd79BUhbnJTg+DHTsXze3bjomVulkKpcTagStI3xWXbefyXE4xMrXo8qXy6xY0l2YZmct0yFn6ibGhtfMNiYMCYP4XC0Jc4k5Qhrap05vQBc1WA2lUHo4V41w1ECSjYnvz6FQlPZwUS67HoT45MIyPpJ9WsgYylAer40GlXO82n6HD1yEPw+GhlTZ0t2hEzlaNRAwYgcpAW8MPRmwGju9bMmJaA1wX8cfrKMwgxFmuX3TERSR6JifHpDsqM/93X9gYylAEPWS0kXEBq5+WjkTYRA9BZqlAy1lRXVqIHxuS87g0ZpUoKLC3+MB868CY2RoLRn490tbkuyPT4uycFSgMqr5erTBGoUVcGemiYRiZq9EoheQ4FVCsOemiAiER2cKYDi7fVlHaQSCBM/mzkXJadcg9pwfY9NofYen/+WHh9ahvaHQcSla+zV7Sr5LmGKdRo3sGFTlVJXH5IC2FdWEM1E5Ndev6ECwWAYij8HLIEKQDgu0ptnXypfVJHBObooVtp6fJbJGJ98K6srwe5Ol+RgKcDqRZZtoeINlRvByj1N7LU1G0RGmlf6lVONaQoZcrG7ugmvv70RPg8D/ENlsJxFYnYi6CoUNk2u0LtOvRZXH3s+qoN1Mcfo7J3VZcX4xJvV5dJ32DMAEygu5t+vvqVcAM/4Auls2bPvG5+v34XcbD90mWSdmkaS8NMOZ8Cv4Q9PvoONWyrhS8sAyxyXsDVAW6Tlb7t7H/zxzZg//RzsCdZCU7rf0KFFLwXJyTo+cWZ1ufQPOjr4mRkUxQoi5fWNhnrbPS8bn60jJQhAJXPIzooiIU30y4mxCfg9cuH74GOr8MLKL5HuE2A5U6AE8oAuUhp7Q8sCWAC/P+cOFB1+KiobamTg277seJkHq6gob9yDC6f1LqvLpW9p3TUpKTGBYr7901t3HXT0vRf4vL6VuyqD/mtuf0FfcOFRyhknTWIZaT6ompV4nWjI1IpEDXzx9U489pf38d7H3yPNa4BlT4Q6pBCiNgKw5JUKJ0G31h0q/li0SP792c9WItOXBi/lKdjfmVymYT2CYKQe/1l4llQYoid1fFz6ng7bhiUyHGJn6dxVI2bcdZrXl/ZUxFQLlix9G8+9+KkxfnSeyJGzQdc7w0Kmg8VHKBzFjrI6fLe5AuFQWNaaYTlHQBk2084Si+96PcEyhYRMgfzzBfdg+sGT8dj7K7CtpgzNRgQUakanOh6cnY8bjr8Ylx91rryNPNA0CYOCS/LZW1Bl6mORsuOjX72VN2PxzIDHuCHNr11aXa/nvb22XNae6TLHUAgY0YYeRG5aPn+vP4D0vNHguYeDZxTYdr8p172pWI/LU1zsjbFfzPopLj7yx3j1u/es3GLOMWbQwfjB6EJk+dJbzDZX+BNPKvqa6GSkLjUoOrSq9JZyALfmFz5wvyegn6lpykQIM4sJaGAy4bcVQZJjmkLRPCz9yAsYpXcJWaQvNnuJKxDcBxbIt5JgyO9vUiKM5WuhSaem0bplsgdbR6ApWpQS5OcdcdpePUz/Fq/L1KV7nL6tbaQNWbsOQxLp3FQpLTVAATlFpbysdO5uAMtjaUexEPyZK+vOZkzNEmY0ZvmXZ6DI0dcAKGuLklbsp0EeKKpBWdNouWTjrBnbY0jArVqbTnSltVyWIcApDhA8UHD6trqBjpaNu55B3HRjqzOBUliKMHuRMpu2DIZMFqAs+Y5UTmIUUrF8/tYMjxpg4GZ8SfEyscKpBmGXM7OhcV9TgLJqa7si2TNAW0gpFZqNXFKC07e7qg3Z58le+sW4WGUCq6Gv7vIRCJJaoV30qAmVRmpnmyg2C6irVCYK2feoDN/u0LGr2sTwXNq8St1M4JIanD7dvtvAhh267PMkpGu0I+GB/nVZBjlSyGeZMPW1guKAPfUC762PSpMoiclcLn0E9Sn17Yff6NjTIGSfxz0DyA/IEJ4IyWJ3XyXhCuCtaiY7JWjNZR0Wyr2A7EHdBD74lsocuqP//ggtq6hv3/s6Ir1APVvrMfJJ0+MJ2rLYJQlXgKE5B1PdkSbLpolbfzuFiqBl+Bhe+TSCbZVGSw0al/0DGv1JYqhvX/ssgnQ/HRTek+/W4nhssmUxVQpgjfZrl7IoA6uUbswEo6lAebWJx/9FCfqJVC+XvkaKLQMe/WcQ5bWmXAD3GJI9hnKSResanVsiiZ0BioW8nmBii9wGkCkGiYOmxcwAQ+maMD7dROma7lpgf4BGf+rLTzZGUbqmGZl+BqOHxgPJHJdRw3wjPZuiItGlKiVUAWbDvp4pvk1Wx5BdGNEFbni8ARW1prQb3QXxwIX6jvqQ+vL6xxugm7YJ30MFaME0pAJszlnbpYwnVAFWt4z47D0z0iAYS7wdRK4yv4dhw04Dv3i0HrpB4dOpCZNwSSxyoUtnCugCv3isHht3GbJvexN6zxhTzUi9ALQPpEmeX9jlSiKhCoASS28Vxj4RplHFuEaWem91eS/owWWnM6xZF8W1jzagpoHCEiwlSPzdXBIN9RH1lRXeYuLnjzZgzVdRZKWzXsYACcE4ReAYVQozPpHttmWyMxKrALSOLy7m3z6R1yAY3mWKj8LKerSW7w7yENB64O/vNuPCxXX4ersuHygtpFxF6J84gk99RH21fpuOixbX4cX3mmVfGr2UFJI1KXMM75IMkix2F4qWYAWgGWCOdU1h/lUIk+azRN+jBRL03AyGdd/rmHdPHR56KYiGoGhRBDKX6D30p1PSNNU1cw7k+znP3ekDR/AbQkL21bx76/DVVl32YfdbVjEgBLdkjv3VereUxS4tkBjjFOLBCokYc0V1FteNb7iiDRNmlLxBSVMEy44EGsMCk0epuPrMAH44zSNHFZf+Q31Q4NVPI3jk5aActNJ9dMJkwpwYJuMaN41ouakqh25emlsnY9i62YxNjoSQ66mUGeMWVC5WPNk3G5FagyVjY6ANzu5wsFnI0eTgPAUzJ2o4frIHBcMU6VqjdYOHliUuSScSFTKkuT4ksLXcwFvrInjv6yi2V1HRACDgpeSjxK3ZBKArnizViNTfv3HZ4FscGezui8YYDBcnk6xpJ6objzBRdw3nil8I8uwmL45T2pe2h4ioqDHxzJthlL4VRoBGGg5oKoUyx/ldXHoECXdUFzJ8JRgWiBqW0NOoTyTE5GlBCM5UxYjUN+iC/0H+2pbB7kieONCmWAkzx11W9ZDizbrOjNQYoKyXFOHMCI5iOLa4S+pwyihSXos8PimBI357TIN7chU9XP3QpieHXu/IXizfNDkzQKtmMtPTeDci9XO54hsi9GYzpgN7E4Aj+IRcfMgiQAm4sEvs2MtPmReYcGe4Da16VR8zInXlJhf3WnZ/7MT15rix1wJjL6tcqHqzlxrNtUYyNsdcDlwEhKF4shWjuX7BxicGPxGr7e+Q3DGxFCbFYmw6OG+ZEa79h+LNVoQQ8Z1S5+LSGULQwlcxwnte2vjEoOWW8McXf5ZcBQATpZMWCVoLAL7LjUj9Fq4FyPHV7ercxaVrTINpaarZ3LAxzKOXAczEClk+JC5jK8kKQFvRVq2hjU9mVgnFPA+mUcu4V6EKEm4Xu/QIYZokQ8KMVJtm87wdy0ZWk4ztVakkBpKvAETpXEOaQkuHfGIa4XkCLMIUD3eVwCVuSPgVLx1gEWZG89xNyw/6RIY8y3pW8ZPcRXBHZr+pYvUJ+vhLy38CLfAUg8gQerMOFn8lOZcDEGEaTPUrQqDRjDb8dNPyg15yZKqnTyO1CkDYSjDmkp3HKVpaKVd9+UakjrxDdiibi0tHBGHSgtc0wruMSNPczU8d9E5vhZ9IjQnUltUn6NRw+gI6InOMaOMa1ZergMkySD2axlz2Z4RBskEyQrKihxtPSJTw940CEKQERULZ8qchG7KUrSeZzY33ADzCtQyFNjbky+XAxpYDSyZY1AzX30uysuUvIzZIdyfJUAJIvQnUFjtcgn41fkHZUYJ571YU78n0dzPaRIeUkUvLNY0OGGQ6kzxejWtpMpbfMMKvMdF8x3fL8j+Uj6GNzCSCvlUAiVV/1FnFj19Q8x/g7CbOtZkUQGrqTZRboMuqAZRb0HKUY/IC61xSgZ27JyiNi4SA6vlwlatpshy+aTa/LwzjgY1PDH5BtobcnKVFcfv5u6MfKIBNO80WbNwVdecxEz+FiJ7CPVk+WTnUCJMu2OcFCDlDCKugaFybHy59BaWJy3mdKiFzOgyacRVM8clgLTNSGwbzvCI4nt64NOuvLf2a4FG/Lf1HARzs+CHnrwWX7ThEFb4fCYUVctM8BowdBMDPVB/Nk7KMunQgufR75NJOGKCq4UIPU3tDEGInGP9AmMbHpgf/3Pz4kO86k4Vk0P8UoMUsArfiOlpH93HXCq/ZXDNU0VEgmDFSGGY2YzwAJvzJeDguCUawkBBmkCm8lgllm6H6tnKvv2Lj71hz653IJN6775NFP1WANhQLTvWGZMkVGVPkst/Rh33c/xWgHbRcAjC3lM+uzGOYM0f+a2PZ2gH2PQ5M0vMLrbXaqlVYPaRKYNI6gZJF7hrOxcXFxaUP+P9mzhVpw4SEygAAAABJRU5ErkJggg==
// @match        https://school.mos.ru/*
// @run-at       document-start
// @inject-into  page
// @grant        none
// @noframes
// @downloadURL  https://demonannia.github.io/zhurnalchik/zhurnalchik.user.js
// @updateURL    https://demonannia.github.io/zhurnalchik/zhurnalchik.user.js
// ==/UserScript==

/*
Журнальчик. Все права защищены.
Copyright (c) 2026 DemonAnnia

Эти условия действуют для версий 0.74.1 и новее.

Можно: бесплатно установить программу с сайта https://demonannia.github.io/zhurnalchik/
и пользоваться ею в своей работе, делиться ссылкой на этот сайт.

Нельзя без письменного согласия автора: копировать код программы и его части, изменять
его, выкладывать и передавать саму программу или её переделки, продавать её, использовать
код в других программах.

Программа предоставляется «как есть», без гарантий. Автор не отвечает за убытки от её
использования. Программа неофициальная и не связана с МЭШ.

Эти условия не касаются части кода из программы mesh-pult: на неё действует лицензия MIT,
её текст приведён ниже. Версии до 0.74.0 включительно вышли под лицензией MIT, и для них
она остаётся в силе.

Часть кода — из программы mesh-pult:

MIT License

Copyright (c) 2026 Myrat Myradov

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/

// Собрано из src/core. Правки вносить там, затем npm run build.
(() => {

// ===== src/core/text.js =====
/**
 * Разбор команд учителя. Без сети и без страницы, поэтому проверяется обычными тестами.
 * Этот файл: приведение текста к одному виду и словари.
 */

/** Нижний регистр, ё → е. */
const norm = s =>
  String(s || "")
    .toLowerCase()
    .replace(/ё/g, "е")
    .trim();

const GRADE_WORDS = {
  2: 2,
  3: 3,
  4: 4,
  5: 5,
  два: 2,
  двойка: 2,
  двойку: 2,
  двойки: 2,
  три: 3,
  тройка: 3,
  тройку: 3,
  тройки: 3,
  четыре: 4,
  четверка: 4,
  четверку: 4,
  четверки: 4,
  пять: 5,
  пятерка: 5,
  пятерку: 5,
  пятерки: 5,
  отлично: 5,
  хорошо: 4,
  удовлетворительно: 3,
  неудовлетворительно: 2,
  н: "Н",
  нет: "Н",
  нету: "Н",
  энка: "Н",
  энку: "Н",
  отсутствует: "Н",
  отсутствуют: "Н",
  отсутствовал: "Н",
  отсутствовала: "Н",
  отсутствовали: "Н",
};

const DELETE_WORDS = new Set("убери убрать уберите удали удалить удалите сними снять снимите сотри стереть".split(" "));

const SET_WORDS = new Set("поставь поставьте поставить ставь выставь выставить отметь отметить добавь".split(" "));

const STOP_WORDS = new Set(
  (
    "поставь поставьте поставить ставь ставим выставь выставить отметь отметить запиши запишите добавь " +
    "и а по за на в во у с пожалуйста оценку оценки оценка отметку отметки отметка балл балла баллов ученику ученице ученикам класс класса классе " +
    "урок урока уроке сегодня еще также потом"
  ).split(" "),
);

const ORDINALS = {
  первый: 1,
  первом: 1,
  второй: 2,
  втором: 2,
  третий: 3,
  третьем: 3,
  четвертый: 4,
  четвертом: 4,
  пятый: 5,
  пятом: 5,
  шестой: 6,
  шестом: 6,
  седьмой: 7,
  седьмом: 7,
  восьмой: 8,
  восьмом: 8,
};

// ===== src/core/names.js =====
/**
 * Падежные формы имён и фамилий, поиск с опечаткой.
 */

const IRREGULAR_STEMS = { павел: ["павл"], лев: ["льв", "лев"], петр: ["петр"] };

// Все падежные формы одного слова (фамилии или имени)
function forms(w) {
  w = norm(w);
  const out = new Set([w]);
  const add = (st, ends) => ends.split(" ").forEach(e => out.add(st + e));
  if (w.includes("-")) {
    const [a, ...r] = w.split("-");
    const A = forms(a);
    const B = forms(r.join("-"));
    for (const x of A) {
      for (const y of B) {
        out.add(x + "-" + y);
      }
    }
    return out;
  }
  if (IRREGULAR_STEMS[w]) {
    IRREGULAR_STEMS[w].forEach(st => add(st, "а у ом ем е"));
    return out;
  }
  if (/(ов|ев|ин|ын)а$/.test(w)) {
    add(w.slice(0, -1), "ой у ою ы е");
  } else if (/(ов|ев|ин|ын)$/.test(w)) {
    add(w, "а у ым ом е");
  } else if (/[а-я]{2}(ий|ый|ой)$/.test(w) && !/(лий|рий|гений|сений|ений|тий|вий|дий)$/.test(w)) {
    add(w.slice(0, -2), "ого его ому ему ым им ом ем");
  } else if (/(ая|яя)$/.test(w)) {
    add(w.slice(0, -2), "ой ую ою ей юю");
  } else if (/[ая]$/.test(w)) {
    add(w.slice(0, -1), "ы и е у ю ой ей");
  } else if (/[йь]$/.test(w)) {
    add(w.slice(0, -1), "я ю ем е и");
  } else if (/[бвгджзклмнпрстфхцчшщ]$/.test(w)) {
    add(w, "а у ом ем е");
    const m = w.match(/^(.+)(ец|ок|ек)$/); // Кравец → Кравцу
    if (m) {
      add(m[1] + m[2][1], "а у ом ем е");
    }
  }
  return out;
}

/** Расстояние Левенштейна, не дальше max. */
function editDistance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) {
    return max + 1;
  }
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) {
      c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    p = c;
  }
  return p[b.length];
}

// students: [{id, name:"Фамилия Имя ...", groupId}]
function buildNameIndex(students) {
  return students.map(s => {
    const [last, first] = norm(s.name).split(/\s+/);
    return { s, last: forms(last), first: first && !/\./.test(first) && first.length > 1 ? forms(first) : new Set() };
  });
}

// ===== src/core/classes.js =====
/**
 * Номер и буква класса в тексте: «10-И», «9 м».
 */

/** «Информатика 10-И 2гр» → «10-и». */
const classOf = g => {
  const m = norm(g).match(/(?:^|[^\d])(\d{1,2})\s*-?\s*([а-я])(?![а-я])/);
  return m ? m[1] + "-" + m[2] : null;
};

/** Вынуть класс из текста. */
const extractClass = text => {
  let cls = null;
  const t = text.replace(/(^|[^\dа-я:.])(\d{1,2})(\s*-\s*|)([а-я])(?=[\s,.;:!?]|$)/, (m, p, n, sep, l) => {
    if (+n < 1 || +n > 11) {
      return m;
    }
    cls = n + "-" + l;
    return p + " ";
  });
  if (cls) {
    return [cls, t];
  }
  // «9 м» с пробелом (так пишет голосовой ввод): только 6–11, чтобы не спутать с оценкой
  const t2 = text.replace(/(^|[^\dа-я:.])([6-9]|1[01])\s+([а-я])(?=[\s,.;:!?]|$)/, (m, p, n, l) => {
    cls = n + "-" + l;
    return p + " ";
  });
  return [cls, t2];
};

/** Ученик, для которого группа создана: «Лисицына О.», у обычной группы null. */
const pupilOfGroup = group => {
  const mark = groupMark(group);
  return mark && !/^\dгр$/.test(mark) ? mark : null;
};

/** Чем группа отличается от другой такой же: «Лисицына О.» у индивидуальной, «1гр» у подгруппы, иначе null. */
const groupMark = group => {
  const full = group.match(/([А-ЯЁ][а-яё-]+) ([А-ЯЁ])[а-яё]+ [А-ЯЁ][а-яё]+(?:вна|вич|ична|ьич|оглы|кызы)(?![а-яё])/);
  const short = group.match(/инд\.? ([А-ЯЁ][а-яё-]+) ([А-ЯЁ])\./i);
  const pupil = full || short;
  if (pupil) {
    return `${pupil[1]} ${pupil[2]}.`;
  }
  const part = group.match(/(\d)\s*гр/i);
  return part ? part[1] + "гр" : null;
};

// ===== src/core/work-forms.js =====
/**
 * Виды работ в команде и какие из них требуют фото.
 */

// Виды работ в команде: «за виртуальный практикум», «за устный», «за дз», «за вп»
const formWords = f =>
  norm(f)
    .split(/[^а-я\d]+/)
    .filter(Boolean);

/** Слова совпадают началом. */
const isSimilarWord = (a, b) => {
  if (a === b) {
    return true;
  }
  let i = 0;
  while (i < a.length && a[i] === b[i]) {
    i++;
  }
  return i >= Math.max(4, Math.min(a.length, b.length) - 2);
};

function findForms(t, names) {
  const ws = [...t.matchAll(/[а-я\d]+/g)].map(m => ({ w: m[0], a: m.index, b: m.index + m[0].length }));
  const out = [];
  const list = [...new Set(names)].map(n => ({
    n,
    f: formWords(n),
    ini: formWords(n)
      .map(x => x[0])
      .join(""),
  }));
  for (let i = 0; i < ws.length; i++) {
    const za = ws[i].w === "за" || ws[i].w === "по";
    const j = za ? i + 1 : i;
    if (!ws[j] || (ws[j].w in GRADE_WORDS && /\d/.test(ws[j].w))) {
      continue;
    }
    const w = ws[j].w;
    const hit = (n, last) => {
      out.push({ n, a: ws[i].a, b: ws[last].b });
      i = last;
    };
    const full = list
      .filter(x => x.f.length && x.f.every((q, k) => ws[j + k] && isSimilarWord(ws[j + k].w, q)))
      .sort((a, b) => b.f.length - a.f.length)[0];
    if (full) {
      hit(full.n, j + full.f.length - 1);
      continue;
    }
    if (!za) {
      continue;
    }
    const alias =
      w === "дз" || /^домашк/.test(w) ? "домашнее задание" : w === "цдз" ? "цифровое домашнее задание" : null;
    let c = alias ? list.filter(x => x.f.join(" ") === alias) : [];
    if (!c.length) {
      c = list.filter(x => w.length > 1 && w.length < 5 && x.ini === w);
    }
    if (!c.length && w.length >= 4) {
      c = list.filter(x => isSimilarWord(w, x.f[0]));
      if (!c.length) {
        c = list.filter(x => x.f.some(q => isSimilarWord(w, q)));
      }
    }
    if (c.length > 1) {
      return {
        error: `Уточни вид работы: ${c
          .slice(0, 4)
          .map(x => x.n)
          .join(" или ")}?`,
      };
    }
    if (c.length) {
      let last = j;
      while (!alias && ws[last + 1] && c[0].f.some(q => isSimilarWord(ws[last + 1].w, q))) {
        last++;
      }
      hit(c[0].n, last);
    }
  }
  return { found: out };
}

// Формы контроля, по которым нужно загружать работы учеников (памятка «Формы контроля и выгрузка», 14 форм)
const PHOTO_FORMS = new Set([
  "решение задач",
  "тест",
  "кратковременный письменный опрос",
  "терминологический диктант",
  "словарный диктант",
  "изложение",
  "математический диктант",
  "диктант",
  "географический диктант",
  "осложненное списывание",
  "комбинированная работа",
  "сочинение",
  "эссе",
  "личное письмо/открытка",
]);

const needsPhoto = name => {
  const n = norm(name)
    .replace(/\s*\/\s*/g, "/")
    .replace(/\s+/g, " ");
  return PHOTO_FORMS.has(n) || n === "личное письмо";
};

const isControl = name => /^контрольная/.test(norm(name));

// ===== src/core/points.js =====
/**
 * «Точка» в командах: «Иванову точка 2 до 29», «всем точка 2 до 15 января».
 * Точка — предполагаемая оценка со сроком: не сдал к этому дню, и МЭШ сам делает её обычной.
 */

const MONTH_STEMS = "январ феврал март апрел ма июн июл август сентябр октябр ноябр декабр".split(" ");

/** Вынуть «точку» и срок из текста: { text, point: { d, m, y } | {} } либо { error }; без точки — { text }. */
function extractPoint(raw) {
  let text = norm(raw);
  const word = /(^|[\s,])(?:с\s+)?(?:точка|точку|точки|точкой)(?=[\s,.!]|$)/;
  if (!word.test(text)) {
    return { text: raw };
  }
  text = text.replace(word, "$1");
  const due = text.match(
    new RegExp(
      `(^|\\s)(?:до|к)\\s+(\\d{1,2})(?:[./](\\d{1,2})(?:[./](\\d{2,4}))?|(?:-?го)?\\s+(${MONTH_STEMS.join("|")})[а-я]*)?(?:\\s*-?\\s*(?:числа|го))?(?=[\\s,;.!]|$)`,
    ),
  );
  if (!due) {
    return /(^|\s)до(\s|$)/.test(text)
      ? { error: "Не поняла срок точки. Напиши так: точка 2 до 29 или до 15.01" }
      : { text, point: {} };
  }
  const month = due[3] ? +due[3] : due[5] ? MONTH_STEMS.indexOf(due[5]) + 1 : null;
  const year = due[4] ? +due[4] + (due[4].length === 2 ? 2000 : 0) : null;
  return { text: text.replace(due[0], " "), point: { d: +due[2], m: month, y: year } };
}

/** Срок точки днём «ГГГГ-ММ-ДД»: ближайший подходящий после today, null — такого нет. */
function pointDay({ d, m, y }, today) {
  const [year, month] = today.split("-").map(Number);
  for (let k = 0; k < 13; k++) {
    const at = new Date(Date.UTC(year, month - 1 + k, d));
    const day = at.toISOString().slice(0, 10);
    const fits =
      at.getUTCDate() === d && (!m || at.getUTCMonth() + 1 === m) && (!y || at.getUTCFullYear() === y) && day > today;
    if (fits) {
      return day;
    }
  }
  return null;
}

// ===== src/core/parse-command.js =====
/**
 * Текст команды → список действий. Любая неоднозначность — ошибка, а не догадка.
 */

/** raw — текст, students — ученики, formNames — виды работ. Возвращает { items } или { error }, у точки ещё point. */
function parse(raw, students, formNames = []) {
  const cut = extractPoint(raw);
  if (!cut.point && !cut.error) {
    return parseCommand(raw, students, formNames);
  }
  // «ДЗ: дорисовать точку» — это задание, а не отметка
  const asIs = parseCommand(raw, students, formNames);
  if (asIs.kind === "hw" || asIs.kind === "nohw") {
    return asIs;
  }
  if (cut.error) {
    return cut;
  }
  const r = parseCommand(cut.text, students, formNames);
  if (r.error) {
    return r;
  }
  if (r.items.some(i => i.del)) {
    return { error: "Убрать точку можно в строке ученика: нажми на неё." };
  }
  if (r.items.some(i => i.grade === "Н")) {
    return { error: "Точка бывает только у отметки, не у «Н»." };
  }
  return { ...r, point: cut.point };
}

function parseCommand(raw, students, formNames = []) {
  let t = norm(raw)
    .replace(/[«»"']/g, " ")
    .replace(/[–—]/g, "-");
  if (!t) {
    return { error: "Напиши команду, например: поставь Казаковой 5" };
  }

  const nohw = t.match(/без\s*(д\s*\/?\s*з(?![а-я])|домашн[а-я]*(\s+задани[а-я]*)?|домашк[а-я]*)/);
  if (nohw) {
    const [cls, rest] = extractClass(" " + t.replace(nohw[0], " ") + " ");
    const junk = rest.split(/[^а-я\d]+/).filter(x => x && !STOP_WORDS.has(x));
    if (junk.length) {
      return { error: `Не поняла: «${junk[0]}». Напиши так: без дз 9-М` };
    }
    return { kind: "nohw", cls };
  }
  const hw = t.match(
    /^(?:(?:задай|запиши|поставь|добавь)\s+)?(д\s*\/?\s*з(?![а-я])|домашн[а-я]*(?:\s+задани[а-я]*)?|домашк[а-я]*)[\s:]*/,
  );
  if (hw) {
    const orig = String(raw).trim().slice(hw[0].length);
    const cl = "(\\d{1,2})\\s*-?\\s*([а-яА-ЯёЁ])(?![а-яА-ЯёЁ])";
    const more = /^\s*(?:,|и\s)\s*(\d{1,2})-?([а-яА-ЯёЁ])(?![а-яА-ЯёЁ])/;
    const m = orig.match(new RegExp("^\\s*(?:для\\s+)?" + cl));
    const classes = [];
    let rest = orig;
    if (m) {
      classes.push(m[1] + "-" + norm(m[2]));
      rest = orig.slice(m[0].length);
      for (let q; (q = rest.match(more)); rest = rest.slice(q[0].length)) {
        classes.push(q[1] + "-" + norm(q[2]));
      }
      rest = rest.replace(/^\s*(?:класс[а-я]*)?\s*[:,.\-–—]?\s*/, "");
    }
    const text = rest.replace(/^[:\s]+/, "").trim();
    if (!text) {
      return { error: "Напиши и само задание: дз 9-М: §12, №3" };
    }
    return { kind: "hw", cls: classes[0] || null, classes: [...new Set(classes)], text };
  }

  if (/(^|\s)не\s/.test(t)) {
    return { error: "Команды с «не» не выполняю, чтобы не ошибиться. Напиши, что нужно поставить." };
  }
  if (/(^|\s)(исправь|замени|поменяй|отмени)/.test(t)) {
    return { error: "Чтобы исправить, убери старое и поставь новое: «Казакова убрать 4, Казакова 5»." };
  }

  let lesson = null;
  const found = extractClass(" " + t + " ");
  const cls = found[0];
  t = found[1];
  t = t.replace(/(\d{1,2})[:.](\d\d)(?!\d)/, (m, h, mi) => {
    lesson = { time: h.padStart(2, "0") + ":" + mi };
    return " ";
  });
  if (!lesson) {
    t = t.replace(/(^|\s)(\d)(?:\s*-?\s*(?:й|ый|ой|ом|м|ем))?\s+урок[а-я]*/, (m, p, n) => {
      lesson = { n: +n };
      return " ";
    });
  }
  t = t.replace(/(^|\s)([а-я]+)\s+урок[а-я]*/, (m, p, w) => (ORDINALS[w] ? ((lesson = { n: ORDINALS[w] }), " ") : m));

  t = t.replace(/([а-я]{3,})(\d)/g, "$1 $2"); // «герасимович5»
  const idx = buildNameIndex(students);
  const vocab = [];
  idx.forEach(e => {
    for (const f of e.last) {
      vocab.push([f, e]);
    }
  });

  const read = t => {
    const tokens = []; // {g} | {n:{word,cands,fuzzy}} | {sep}
    for (const part of t.split(/([,;\n]+)/)) {
      if (/^[,;\n]+$/.test(part)) {
        tokens.push({ sep: 1 });
        continue;
      }
      const ws = part
        .split(/[^а-я\d-]+/)
        .map(w => w.replace(/^-+|-+$/g, ""))
        .filter(Boolean);
      for (let i = 0; i < ws.length; i++) {
        const w = ws[i];
        if (DELETE_WORDS.has(w)) {
          tokens.push({ del: 1 });
          continue;
        }
        if (SET_WORDS.has(w)) {
          tokens.push({ set: 1 });
          continue;
        }
        if (w in GRADE_WORDS) {
          tokens.push({ g: GRADE_WORDS[w] });
          continue;
        }
        const byLast = idx.filter(e => e.last.has(w));
        const byFirst = idx.filter(e => e.first.has(w));
        if (byLast.length || byFirst.length) {
          const nx = ws[i + 1];
          let both = [];
          if (nx) {
            both = byLast.filter(e => e.first.has(nx)).concat(byFirst.filter(e => e.last.has(nx)));
          }
          if (both.length) {
            tokens.push({ n: { word: w + " " + nx, cands: both.map(e => e.s) } });
            i++;
          } else {
            tokens.push({ n: { word: w, cands: (byLast.length ? byLast : byFirst).map(e => e.s) } });
          }
          continue;
        }
        if (STOP_WORDS.has(w)) {
          continue;
        }
        if (/^\d+$/.test(w)) {
          return { error: `«${w}» — такой отметки нет. Можно 2, 3, 4, 5 или Н.` };
        }
        // Начало фамилии или имени: «герас 5»
        if (w.length >= 3) {
          const st = idx.filter(e =>
            norm(e.s.name)
              .split(/\s+/)
              .slice(0, 2)
              .some(x => x.startsWith(w)),
          );
          if (st.length) {
            tokens.push({ n: { word: w, cands: st.map(e => e.s) } });
            continue;
          }
        }
        const max = w.length >= 8 ? 2 : w.length >= 5 ? 1 : 0;
        let best = max + 1;
        let near = new Set();
        if (max) {
          for (const [f, e] of vocab) {
            const d = editDistance(w, f, max);
            if (d < best) {
              best = d;
              near = new Set([e.s]);
            } else if (d === best && d <= max) {
              near.add(e.s);
            }
          }
        }
        if (near.size) {
          tokens.push({ n: { word: w, cands: [...near], fuzzy: true } });
          continue;
        }
        return { error: `Не нашла «${w}» среди учеников этого дня. Ничего не отправляла.` };
      }
    }
    return { tokens };
  };

  // «две пятёрки» → 5 5
  t = t.replace(
    /(^|\s)(две|два|2|три|3)\s+(двойки|тройки|четверки|пятерки)(?=[\s,;.!]|$)/g,
    (m, p, k, g) =>
      p +
      Array(/^(три|3)$/.test(k) ? 3 : 2)
        .fill(GRADE_WORDS[g])
        .join(" "),
  );

  const marks = (t, prev) => {
    // «всем 5», «всем 5 кроме Иванова», «Иванову 4, остальным 5»
    let all = null;
    const num = Object.keys(GRADE_WORDS)
      .filter(k => GRADE_WORDS[k] !== "Н")
      .sort((a, b) => b.length - a.length)
      .join("|");
    const who = "(?:всем|всему|все|остальным|остальные)(?:\\s+(?:классу|ученикам|по))*";
    if (/(^|[\s,;])(всем|всему|все|остальным|остальные)(?=[\s,;]|$)/.test(t)) {
      const m =
        t.match(new RegExp(`(^|[\\s,;])${who}\\s+(${num}|н)(?=[\\s,;.!]|$)`)) || // «всем нет» не берём: слишком похоже на обычную речь
        t.match(new RegExp(`(^|[\\s,;])(${num})\\s+${who}(?=[\\s,;.!]|$)`));
      if (!m) {
        return { error: "Всем сразу можно поставить отметку или Н: «всем 5», «всем Н», «всем 5 кроме Иванова»." };
      }
      all = { grade: GRADE_WORDS[m[2]], except: [] };
      t = t.replace(m[0], " , ");
      const ex = t.match(/(^|[\s,;])(?:кроме|без)\s+(.+)$/);
      if (ex) {
        t = t.slice(0, ex.index);
        const q = read(ex[2]);
        if (q.error) {
          return q;
        }
        if (q.tokens.some(x => x.g !== undefined || x.del || x.set) || !q.tokens.some(x => x.n)) {
          return {
            error: "После «кроме» напиши только фамилии. Другую отметку поставь так: «Иванову 4, остальным 5».",
          };
        }
        all.except = q.tokens.filter(x => x.n).map(x => x.n);
      }
    }
    const got = read(t);
    if (got.error) {
      return got;
    }
    let tokens = got.tokens;
    // «Иванову за дз 5, за устный 4» — фамилия берётся из предыдущей части
    if (prev && !all && !tokens.some(x => x.n)) {
      tokens = [...prev, ...tokens];
    }
    if (all && tokens.some(x => x.del)) {
      return { error: "Убирать у всех сразу не умею, это слишком легко сделать случайно." };
    }
    if (all && !tokens.some(x => x.n || x.g !== undefined)) {
      return { items: [], all, names: [] };
    }

    // Соединяем отметки с фамилиями. Любая неоднозначность — ошибка, а не догадка.
    const pair = seq => {
      seq = seq.filter(x => x.n || x.g !== undefined);
      const out = [];
      if (!seq.length) {
        return out;
      }
      if (seq[0].n) {
        let buf = [];
        let last = null;
        for (const x of seq) {
          if (x.n) {
            if (last) {
              buf = [];
              last = null;
            }
            buf.push(x.n);
          } else {
            if (!buf.length) {
              return null;
            }
            buf.forEach(n => out.push({ ...n, grade: x.g }));
            last = x;
          }
        }
        return last ? out : null;
      }
      let g = [];
      let got = false;
      for (const x of seq) {
        if (x.g !== undefined) {
          if (got) {
            g = [];
            got = false;
          }
          g.push(x.g);
        } else {
          got = true;
          g.forEach(v => out.push({ ...x.n, grade: v }));
        }
      }
      return got ? out : null;
    };
    const segs = [[]];
    tokens.forEach(x => (x.sep ? segs.push([]) : segs[segs.length - 1].push(x)));
    const full = segs.filter(s => s.length);
    let items = null;
    if (full.length && full.every(s => s.some(x => x.n) && s.some(x => x.g !== undefined))) {
      const op = full.map(s => [s.some(x => x.del), s.some(x => x.set)]);
      if (
        op.some(([d, a]) => d && a) ||
        (full.length > 1 && full[0][0].del && op.slice(1).some(([d, a]) => !d && !a))
      ) {
        return { error: "Не поняла, что убрать, а что поставить. Напиши так: Казакова убрать Н, Иванов 5" };
      }
      const ps = full.map((s, i) => {
        const q = pair(s);
        return q && q.map(x => ({ ...x, del: op[i][0] }));
      });
      if (ps.every(Boolean)) {
        items = ps.flat();
      }
    }
    if (!items) {
      items = pair(tokens);
      if (items && tokens.some(x => x.del)) {
        if (!tokens[0].del || tokens.some(x => x.set)) {
          return { error: "Не поняла, что убрать, а что поставить. Напиши так: Казакова убрать Н, Иванов 5" };
        }
        items = items.map(x => ({ ...x, del: true }));
      }
    }
    if (!tokens.some(x => x.n)) {
      return { error: "Не вижу фамилии. Пример: поставь Казаковой 5" };
    }
    if (!tokens.some(x => x.g !== undefined)) {
      return { error: "Не вижу отметки. Пример: поставь Казаковой 5" };
    }
    if (!items || !items.length) {
      return { error: "Не поняла, кому какая отметка. Напиши через запятую: Казаковой 5, Иванову 4" };
    }
    return { items, all, names: tokens.filter(x => x.n) };
  };

  const ff = findForms(t, formNames);
  if (ff.error) {
    return ff;
  }
  const F = ff.found;
  if (F.length < 2) {
    if (F.length) {
      t = t.slice(0, F[0].a) + " " + t.slice(F[0].b);
    }
    const m = marks(t);
    if (m.error) {
      return m;
    }
    return { kind: "marks", items: m.items, cls, lesson, all: m.all, form: F.length ? F[0].n : null, pool: students };
  }
  // Несколько видов работ: каждая часть — со своим видом
  const cuts = [0];
  let has = false;
  let pos = 0;
  for (const f of F) {
    const c = t.slice(pos, f.a).search(/[,;\n][^,;\n]*$/);
    if (c >= 0) {
      cuts.push(pos + c + 1);
      has = false;
    }
    if (has) {
      cuts.push(f.a);
    }
    has = true;
    pos = f.b;
  }
  cuts.push(t.length);
  let items = [];
  let prev = null;
  for (let k = 0; k + 1 < cuts.length; k++) {
    const a = cuts[k];
    const b = cuts[k + 1];
    const f = F.filter(x => x.a >= a && x.b <= b);
    if (f.length !== 1) {
      return {
        error: "Не поняла, какая отметка за какой вид работы. Напиши через запятую: Иванову за дз 5, за устный ответ 4",
      };
    }
    const m = marks(t.slice(a, f[0].a) + " " + t.slice(f[0].b, b), prev);
    if (m.error) {
      return m;
    }
    if (m.all) {
      return { error: "«Всем» пиши отдельной командой для каждого вида работы." };
    }
    items = items.concat(m.items.map(x => ({ ...x, form: f[0].n })));
    prev = m.names;
  }
  return { kind: "marks", items, cls, lesson, all: null, form: null, pool: students };
}

// ===== src/core/pick-lesson.js =====
/**
 * К какому уроку дня относится команда.
 */

/** «09:35» → минуты от полуночи. */
const mins = s => {
  const [h, m] = String(s || "")
    .split(":")
    .map(Number);
  return h * 60 + m;
};

// Номер урока — по школьному расписанию (l.num); если МЭШ его не дал, считаем по времени
const nth = (all, l) => l.num || [...new Set(all.map(x => x.begin))].indexOf(l.begin) + 1;

function pickLesson(ls, all, hint, selectedId, now) {
  if (hint) {
    const l = hint.time ? ls.find(x => x.begin === hint.time) : ls.find(x => nth(all, x) === hint.n);
    return l ? { lesson: l } : { error: "У этого класса в этот день нет такого урока. Проверь номер или время." };
  }
  const sel = ls.find(x => x.id === selectedId);
  if (sel) {
    return { lesson: sel };
  }
  const cur = ls.find(x => mins(x.begin) <= now && now <= mins(x.end));
  if (cur) {
    return { lesson: cur };
  }
  const past = ls.filter(x => mins(x.end) < now);
  return { lesson: past.length ? past[past.length - 1] : ls[0] };
}

// lessons: [{id, groupId, group, begin, end}] по порядку дня
function resolve(cmd, lessons, selectedId, now) {
  if (cmd.error) {
    return cmd;
  }
  if (!lessons.length) {
    return { error: "В этот день уроков в расписании нет." };
  }
  if (cmd.kind === "hw" && cmd.classes && cmd.classes.length > 1) {
    const out = [];
    for (const c of cmd.classes) {
      const ls = lessons.filter(l => classOf(l.group) === c);
      const gs = new Set(ls.map(l => l.groupId));
      if (gs.size !== 1) {
        return {
          error: gs.size
            ? `У ${c.toUpperCase()} несколько групп в этот день. Запиши им ДЗ отдельно.`
            : `В этот день нет урока у ${c.toUpperCase()}.`,
        };
      }
      out.push(ls[ls.length - 1]);
    }
    return { kind: "hw", lesson: out[0], lessons: out, text: cmd.text };
  }
  let pool = lessons;
  if (cmd.cls) {
    pool = lessons.filter(l => classOf(l.group) === cmd.cls);
    if (!pool.length) {
      return { error: `В этот день нет урока у ${cmd.cls.toUpperCase()}.` };
    }
  }
  const sel = lessons.find(l => l.id === selectedId);
  let groups = [...new Set(pool.map(l => l.groupId))];
  if (cmd.kind === "marks") {
    groups = groups.filter(g =>
      [...cmd.items, ...(cmd.all ? cmd.all.except : [])].every(it => it.cands.some(c => c.groupId === g)),
    );
  }
  if (!groups.length) {
    return { error: "Эти ученики не из одного класса. Отправь отдельной командой для каждого класса." };
  }
  let gid = groups.length === 1 ? groups[0] : null;
  if (gid === null && sel && groups.includes(sel.groupId)) {
    gid = sel.groupId;
  }
  if (gid === null) {
    return { error: "Подходит несколько классов. Добавь класс, например: 9-М" };
  }
  const p = pickLesson(
    lessons.filter(l => l.groupId === gid),
    lessons,
    cmd.lesson,
    selectedId,
    now,
  );
  if (p.error) {
    return p;
  }
  const r = { kind: cmd.kind, lesson: p.lesson, text: cmd.text };
  if (cmd.point) {
    r.point = cmd.point;
  }
  if (cmd.kind === "marks") {
    r.items = cmd.items.map(it => ({
      word: it.word,
      grade: it.grade,
      del: !!it.del,
      form: it.form || cmd.form || null,
      fuzzy: !!it.fuzzy,
      cands: it.cands.filter(c => c.groupId === gid),
    }));
  }
  if (cmd.all) {
    const out = new Set();
    for (const n of [...cmd.items, ...cmd.all.except]) {
      const c = n.cands.filter(x => x.groupId === gid);
      if (c.length > 1) {
        return { error: `«${n.word}»: таких несколько. Напиши фамилию с именем.` };
      }
      out.add(c[0].id);
    }
    r.all = cmd.all.grade;
    for (const st of cmd.pool) {
      if (st.groupId === gid && !out.has(st.id)) {
        r.items.push({
          word: st.name,
          grade: cmd.all.grade,
          form: cmd.form || null,
          del: false,
          fuzzy: false,
          all: true,
          cands: [st],
        });
      }
    }
  }
  return r;
}

// ===== src/core/minimums.js =====
/**
 * Список минимумов отметок, который учитель вводит текстом.
 */

// Минимумы оценок задаёт учитель текстом, по строке на класс: «9-А Информатика 3 за четверть».
// Вместо класса можно фамилию (индивидуальная программа), предмет и период можно не писать.
const PERIOD_TYPES = [
  [/полугод/, "h"],
  [/триместр/, "t"],
  [/четверт/, "q"],
];

function parseMins(text) {
  const rules = [];
  const bad = [];
  for (const raw of String(text || "").split(/\n/)) {
    const t = norm(raw)
      .replace(/[–—]/g, "-")
      .replace(/[|;,\t]+/g, " ")
      .trim();
    if (!t) {
      continue;
    }
    const c = t.match(/^(\d{1,2})\s*-?\s*([а-я])(?![а-я])\s*/);
    const w = c ? null : t.match(/^([а-я-]{3,})\s*/);
    if (!c && !w) {
      bad.push(raw.trim());
      continue;
    }
    const rest = t.slice((c || w)[0].length);
    const n = rest.match(/(^|\s)(\d{1,2})(?!\d|-?[а-я])/);
    if (!n) {
      bad.push(raw.trim());
      continue;
    }
    const type = (PERIOD_TYPES.find(([re]) => re.test(rest)) || [])[1] || null;
    const subj = rest
      .replace(n[0], " ")
      .replace(/(^|\s)(за|в|минимум|оценок|отметок|оценки|отметки|четверть|четверти|полугодие|триместр)(?=\s|$)/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    rules.push({
      cls: c ? c[1] + "-" + c[2] : null,
      who: w ? w[1].slice(0, Math.max(4, w[1].length - 1)) : null,
      subj,
      n: +n[2],
      type,
    });
  }
  return { rules, bad };
}

const subjectStem = x => (x.split(/[^а-я]+/).find(w => w.length > 2) || "").slice(0, 7);

/** Какое правило минимума подходит группе. */
function target(group, subject, rules = []) {
  const g = norm(group);
  const sb = norm(subject) || g;
  const c = classOf(group);
  const club = /^группа\s/i.test(String(group).trim()); // внеурочка: «Группа Программирование 7И», минимумы предметов к ней не относятся
  const at = r => (!r.subj ? 900 : (k => (k < 0 ? -1 : k))(sb.indexOf(subjectStem(r.subj)))); // чем раньше в названии предмета, тем точнее
  const best = rules
    .filter(r => (r.who ? g.includes(r.who) : !club && r.cls === c) && at(r) >= 0)
    .sort((a, b) => !!b.who - !!a.who || at(a) - at(b))[0];
  return {
    n: best ? best.n : 0,
    type: (best && best.type) || (c && +c.split("-")[0] >= 10 ? "h" : "q"),
    own: best ? best.type : null,
  };
}

// ===== src/core/periods.js =====
/**
 * Учебные периоды из ответа МЭШ.
 */

// Учебные периоды из ответа МЭШ: ищем список с датами начала и конца, каникулы пропускаем
const isoDate = v => {
  if (Array.isArray(v) && v.length >= 3) {
    return `${v[0]}-${String(v[1]).padStart(2, "0")}-${String(v[2]).padStart(2, "0")}`;
  }
  const t = String(v || "");
  let m = t.match(/^(\d{4})-(\d\d)-(\d\d)/);
  if (m) {
    return m[0];
  }
  m = t.match(/^(\d\d)\.(\d\d)\.(\d{4})/);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : null;
};

const pickDate = (o, re) => {
  for (const [k, v] of Object.entries(o)) {
    if (re.test(k)) {
      const d = isoDate(v);
      if (d) {
        return d;
      }
    }
  }
  return null;
};

function periodsOf(arr) {
  if (!Array.isArray(arr) || arr.length < 2 || arr.length > 24) {
    return null;
  }
  const a = arr
    .filter(o => o && typeof o === "object")
    .map(o => ({
      id: o.id,
      name: String(o.name || o.title || ""),
      from: pickDate(o, /^(begin|start|from|date_from|date_begin|date_start)(_?date)?$/i),
      to: pickDate(o, /^(end|finish|to|till|date_to|date_end|date_finish)(_?date)?$/i),
      off: o.is_vacation === true || /каникул/i.test(o.name || o.title || ""),
    }));
  if (a.length !== arr.length || a.some(x => !x.from || !x.to || x.to < x.from)) {
    return null;
  }
  const w = a.filter(x => !x.off).sort((x, y) => x.from.localeCompare(y.from));
  const days = x => (Date.parse(x.to) - Date.parse(x.from)) / 864e5;
  if (w.length < 2 || w.length > 6 || w.some((x, k) => days(x) < 20 || (k && x.from <= w[k - 1].to))) {
    return null;
  }
  const breaks = breaksBetween(w);
  // «1 пг(1)», «1 пг(2)», «2 пг(1)»… — МЭШ разрезает полугодие каникулами, склеиваем обратно по номеру; так же с триместрами
  for (const [t, re, k] of [
    ["h", /^\s*(\d)\s*-?\s*(?:е\s+)?(?:пг|полуг)/i, 2],
    ["t", /^\s*(\d)\s*-?\s*(?:й\s+)?(?:тр|тм)/i, 3],
  ]) {
    const nn = w.map(x => (x.name.match(re) || [])[1]);
    if (nn.some(x => !x)) {
      continue;
    }
    const g = [...new Set(nn)];
    if (g.length !== k) {
      continue;
    }
    return {
      type: t,
      breaks,
      items: g.map(n => {
        const z = w.filter((_, j) => nn[j] === n);
        return {
          id: z.length === 1 ? z[0].id : undefined,
          parts: z.map(x => x.id),
          name: `${n} ${t === "h" ? "полугодие" : "триместр"}`,
          from: z[0].from,
          to: z[z.length - 1].to,
        };
      }),
    };
  }
  return {
    type: { 2: "h", 3: "t", 4: "q" }[w.length] || "m",
    breaks,
    items: w.map(({ id, name, from, to }) => ({ id, name, from, to })),
  };
}

// ===== src/core/school-calendar.js =====
/**
 * Проверка учебного календаря, который учитель вводит сам. Дни — строки «ГГГГ-ММ-ДД», промежуток — [с, по].
 */

const DAY_MS = 864e5;

/** Год, с которого начинается учебный год: и 24.12.2026, и 10.03.2027 → 2026. */
const schoolYearOf = day => {
  const [y, m] = day.split("-").map(Number);
  return m >= 8 ? y : y - 1;
};

const nextDay = (day, n) => new Date(Date.parse(day) + n * DAY_MS).toISOString().slice(0, 10);

/** Перерывы от трёх дней между идущими подряд периодами: это каникулы. */
const breaksBetween = items =>
  items
    .slice(1)
    .map((x, k) => [nextDay(items[k].to, 1), nextDay(x.from, -1)])
    .filter(([from, to]) => Date.parse(to) - Date.parse(from) >= 2 * DAY_MS);

/**
 * Что не так с промежутками. names — подписи строк, year — учебный год.
 * Возвращает текст для учителя или null, если всё в порядке.
 */
function rangesProblem(ranges, names, year) {
  for (const [k, [from, to]] of ranges.entries()) {
    if (!from || !to) {
      return `${names[k]}: впиши обе даты.`;
    }
    if (to < from) {
      return `${names[k]}: конец раньше начала.`;
    }
    if (schoolYearOf(from) !== year || schoolYearOf(to) !== year) {
      return `${names[k]}: дата не из этого учебного года (${year}/${year + 1}).`;
    }
    const other = ranges.findIndex(([a, b], j) => j < k && a <= to && from <= b);
    if (other >= 0) {
      return `${names[other]} и ${names[k].toLowerCase()} пересекаются.`;
    }
    if (k && from < ranges[k - 1][0]) {
      return `${names[k]} начинается раньше, чем ${names[k - 1].toLowerCase()}.`;
    }
  }
  return null;
}

// ===== src/core/occasions.js =====
/**
 * Праздники, каникулы и выходные: как сегодня нарисован Журнальчик и что написано в день без уроков.
 * Добавить праздник: строка здесь и рисунок с тем же ключом в page/panel/mascot-looks.js.
 */

/** [месяц-день, рисунок, название, поздравление]. */
const FESTIVALS = [
  ["01-07", "christmas", "Рождество", "С Рождеством!"],
  ["02-14", "valentine", "День всех влюблённых", "С Днём всех влюблённых!"],
  ["02-23", "defender", "День защитника Отечества", "С Днём защитника Отечества!"],
  ["03-08", "women", "Международный женский день", "С 8 Марта!"],
  ["05-01", "may", "Праздник Весны и Труда", "С Праздником Весны и Труда!"],
  ["05-09", "victory", "День Победы", "С Днём Победы!"],
  ["11-04", "unity", "День народного единства", "С Днём народного единства!"],
];

/** За сколько дней до праздника Журнальчик уже наряжен: сам праздник обычно нерабочий. */
const FESTIVAL_EVE = 2;

/** Каникулы по месяцу, в котором они начались. */
const vacationKind = month =>
  month === 12 || month === 1
    ? ["newyear", "Новогодние каникулы"]
    : month === 2
      ? ["winter", "Зимние каникулы"]
      : month <= 5
        ? ["spring", "Весенние каникулы"]
        : month <= 8
          ? ["summer", "Летние каникулы"]
          : ["autumn", "Осенние каникулы"];

/**
 * Какой это день. vacation — каникулы [с, по] или null; лето считается каникулами и без них.
 * { look, hat, festival: { name, greeting } — только в сам праздник, vacation: { name, to }, weekend }
 * look — ключ рисунка или null, hat — новогодняя шапка.
 */
function occasionOf(day, vacation) {
  const [year, month] = day.split("-").map(Number);
  const range = vacation || (month >= 6 && month <= 8 ? [`${year}-06-01`, `${year}-08-31`] : null);
  const near = FESTIVALS.find(([date]) => {
    const left = (Date.parse(`${year}-${date}`) - Date.parse(day)) / DAY_MS;
    return left >= 0 && left <= FESTIVAL_EVE;
  });
  const kind = range && vacationKind(+range[0].slice(5, 7));
  const weekend = [0, 6].includes(new Date(Date.parse(day)).getUTCDay());
  const look = near ? near[1] : kind ? kind[0] : weekend ? "weekend" : null;
  return {
    look,
    hat: (month === 12 || month === 1) && look !== "christmas",
    festival: near && day.endsWith(near[0]) ? { name: near[2], greeting: near[3] } : null,
    vacation: kind ? { name: kind[1], to: range[1] } : null,
    weekend,
  };
}

// ===== src/core/digital-homework.js =====
/**
 * Цифровое домашнее задание (ЦДЗ): какая попытка в счёт, какая за неё отметка и когда ставить автоматически.
 */

/**
 * Итог ученика. attempts — [{ material, points, scale, at }], materials — [{ id, scale }] все тесты задания.
 * pick: "best" — лучшая попытка каждого теста, "last" — последняя. Тест, который ученик не открывал, — ноль баллов.
 * Нет ни одной попытки — null.
 */
function digitalResult(attempts, materials, pick) {
  if (!attempts.length) {
    return null;
  }
  let points = 0;
  let scale = 0;
  for (const m of materials) {
    const own = attempts.filter(a => a.material === m.id && a.scale > 0);
    const share = a => a.points / a.scale;
    const chosen = own.sort((a, b) =>
      pick === "last"
        ? String(b.at).localeCompare(String(a.at))
        : share(b) - share(a) || String(b.at).localeCompare(String(a.at)),
    )[0];
    points += chosen ? chosen.points : 0;
    scale += chosen ? chosen.scale : m.scale || 0;
  }
  return scale > 0 ? { points, scale, percent: Math.round((points / scale) * 100), tries: attempts.length } : null;
}

/** Что поставить: "5", "4", "3", "2", "НВ", "См" или null. result null — ученик не сделал. */
function digitalMark(result, rules) {
  if (!result) {
    return rules.missing || null;
  }
  if (rules.mode === "seen") {
    return "См";
  }
  const { percent } = result;
  return percent >= rules.five
    ? "5"
    : percent >= rules.four
      ? "4"
      : percent >= rules.three
        ? "3"
        : rules.two
          ? "2"
          : "НВ";
}

/**
 * Когда ставить автоматически, «ГГГГ-ММ-ДД ЧЧ:ММ», или null. day — день урока, end — его конец в минутах.
 * rule: { kind: "lesson" } — через 10 минут после урока; { kind: "after", after, time } — через столько дней;
 * { kind: "days", days, time } — в ближайший из этих дней недели (0 — воскресенье).
 */
function digitalDue(rule, day, end) {
  const two = n => String(n).padStart(2, "0");
  const at = (shift, minutes) => {
    const d = new Date(+day.slice(0, 4), +day.slice(5, 7) - 1, +day.slice(8, 10) + shift, 0, minutes);
    return {
      week: d.getDay(),
      text: `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}`,
    };
  };
  const lessonOver = at(0, end + 10).text;
  const minutes = mins(rule.time || "18:00");
  if (rule.kind === "lesson") {
    return lessonOver;
  }
  if (rule.kind === "after") {
    const { text } = at(+rule.after || 0, minutes);
    return text > lessonOver ? text : lessonOver;
  }
  if (rule.kind === "days" && (rule.days || []).length) {
    for (let k = 0; k < 8; k++) {
      const { week, text } = at(k, minutes);
      if (rule.days.includes(week) && text >= lessonOver) {
        return text;
      }
    }
  }
  return null;
}

// ===== src/core/zip.js =====
/**
 * Архив с работами класса: ZIP без сжатия (фото и так сжаты) и названия файлов по фамилиям.
 */

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  return c >>> 0;
});

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) {
    c = CRC_TABLE[(c ^ bytes[i]) & 255] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

/** files — [{ name, data: Uint8Array }]. Возвращает части архива для Blob. */
function zipParts(files, when = new Date()) {
  const time = (when.getHours() << 11) | (when.getMinutes() << 5) | (when.getSeconds() >> 1);
  const date = ((when.getFullYear() - 1980) << 9) | ((when.getMonth() + 1) << 5) | when.getDate();
  const parts = [];
  const directory = [];
  let offset = 0;
  // числа подряд: [значение, сколько байт]
  const record = fields => {
    const view = new DataView(new ArrayBuffer(fields.reduce((n, [, size]) => n + size, 0)));
    let at = 0;
    fields.forEach(([value, size]) => {
      size === 4 ? view.setUint32(at, value, true) : view.setUint16(at, value, true);
      at += size;
    });
    return new Uint8Array(view.buffer);
  };
  for (const { name, data } of files) {
    const title = new TextEncoder().encode(name);
    const common = [
      [20, 2],
      [0x0800, 2], // названия в UTF-8: в них русские буквы
      [0, 2],
      [time, 2],
      [date, 2],
      [crc32(data), 4],
      [data.length, 4],
      [data.length, 4],
      [title.length, 2],
      [0, 2],
    ];
    const local = record([[0x04034b50, 4], ...common]);
    parts.push(local, title, data);
    directory.push(record([[0x02014b50, 4], [20, 2], ...common, [0, 2], [0, 2], [0, 2], [0, 4], [offset, 4]]), title);
    offset += local.length + title.length + data.length;
  }
  const size = directory.reduce((n, x) => n + x.length, 0);
  const end = record([
    [0x06054b50, 4],
    [0, 2],
    [0, 2],
    [files.length, 2],
    [files.length, 2],
    [size, 4],
    [offset, 4],
    [0, 2],
  ]);
  return [...parts, ...directory, end];
}

/** Без знаков, которые Windows не принимает в названиях, и с «_» вместо пробелов. */
const safeFileName = text =>
  String(text)
    .replace(/[\\/:*?"<>|]/g, " ")
    .trim()
    .replace(/\s+/g, "_");

/**
 * Названия присланных файлов: «Белова_Ирина.png», а если их несколько — «Белова_Ирина_1.png», «Белова_Ирина_2.png».
 * works — [{ pupil, files: [{ name }] }]. Возвращает список той же формы. Полные тёзки получают следующий номер.
 */
function workFileNames(works) {
  const taken = new Set();
  return works.map(({ pupil, files }) => {
    const who = safeFileName(String(pupil).split(/\s+/).slice(0, 2).join(" ")) || "Без_имени";
    return files.map((file, k) => {
      const ending = (/\.[a-zа-яё0-9]{1,5}$/i.exec(file.name || "") || [""])[0].toLowerCase();
      let no = files.length > 1 ? k + 1 : 0;
      const title = () => who + (no ? "_" + no : "") + ending;
      while (taken.has(title())) {
        no = Math.max(no, 1) + 1;
      }
      taken.add(title());
      return title();
    });
  });
}

// ===== src/core/exports.js =====
/**
 * Что доступно снаружи: window.__meshCore в браузере, module.exports в тестах.
 */

const api = {
  norm,
  parse,
  resolve,
  classOf,
  groupMark,
  pupilOfGroup,
  mins,
  nth,
  needsPhoto,
  isControl,
  target,
  parseMins,
  periodsOf,
  isoDate,
  schoolYearOf,
  rangesProblem,
  occasionOf,
  pointDay,
  digitalResult,
  digitalMark,
  digitalDue,
  zipParts,
  safeFileName,
  workFileNames,
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = api;
} else {
  Object.defineProperty(window, "__meshCore", { value: api, configurable: true });
}

})();

// Собрано из src/page. Правки вносить там, затем npm run build.
(() => {
if (window.top !== window || window.__meshHelper) return;
window.__meshHelper = true;

// ===== src/page/base/constants.js =====
/**
 * Имя и версия программы, адреса API МЭШ. Версию подставляет сборка из static/manifest.json.
 */

const VERSION = "0.76.0";

const APP_NAME = "Журнальчик"; // имя программы, меняется только здесь и в manifest.json

console.info(`${APP_NAME} ${VERSION} запущен`);

const FOR_SHARING = true; // версия для других учителей: без кнопок разработки
const CAN_ZOOM = false; // масштаб вкладки меняет только расширение, не Tampermonkey

/** Сайт программы: страница установки и обновления, инструкция с картинками (её собирает scripts/build-guide.mjs). */
const SITE = "https://demonannia.github.io/zhurnalchik/";
const GUIDE_PAGE = SITE + "instruktsiya.html";
const UPDATE_PAGE = SITE + "#obnovlenie";

/** Отчёт об ошибке: что с ним сделать — после скачивания, после копирования и вообще. */
const REPORT = FOR_SHARING
  ? {
      saved: "Отправь этот файл разработчику.",
      copied: "Отчёт скопирован. Отправь его разработчику.",
      send: "скачай отчёт и отправь файл разработчику",
    }
  : {
      saved: "Приложи этот файл в чат с Claude.",
      copied: "Отчёт скопирован. Вставь его в чат с Claude.",
      send: "скачай отчёт и пришли файл Claude",
    };

const core = window.__meshCore;

const CORE_API = "/api/ej/core/teacher/v1";
const PLAN_API = "/api/ej/plan/teacher/v1";
const CLUBS_API = "/api/ej/ec/teacher/v1"; // внеурочка

// ===== src/page/base/dates.js =====
/**
 * Даты. День везде хранится строкой «ГГГГ-ММ-ДД», время — минутами от полуночи.
 */

const pad2 = n => String(n).padStart(2, "0");

/** Сегодня, «ГГГГ-ММ-ДД». */
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
};

// Какой день открыт: null — всегда сегодня
const toIsoDay = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;

/** Сдвинуть день на n дней. */
const shiftDay = (day, n) => {
  const [y, m, d] = day.split("-").map(Number);
  return toIsoDay(new Date(y, m - 1, d + n));
};

const viewedDay = () => state.chosenDate || today();

/** «чт, 24 декабря». */
const dayName = day => {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("ru-RU", { weekday: "short", day: "numeric", month: "long" });
};

/** «чт, 24 дек». */
const dayShort = day => {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(y, m - 1, d)
    .toLocaleDateString("ru-RU", { weekday: "short", day: "numeric", month: "short" })
    .replace(".", "");
};

const dayPhrase = () => (state.day === today() ? "сегодня" : dayName(state.day));

// «Сейчас» для открытого дня: прошлые уроки уже прошли, будущие ещё нет
const minuteOfViewedDay = () =>
  state.day && state.day < today() ? 1440 : state.day && state.day > today() ? -1 : minuteNow();

const minuteNow = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
};

/** «2026-12-24» → «24.12.2026», так даты принимает МЭШ. */
const toRuDate = d => d.split("-").reverse().join(".");

/** Средний балл с двумя знаками: 4,60. */
const formatAverage = x => x.toFixed(2).replace(".", ",");

/** Сдвинуть месяц «ГГГГ-ММ» на n месяцев. */
const shiftMonth = (m, n) => {
  const [y, k] = m.split("-").map(Number);
  const d = new Date(y, k - 1 + n, 1);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`;
};

const sleep = ms => new Promise(x => setTimeout(x, ms));

// ===== src/page/base/session.js =====
/**
 * Вход в МЭШ. Заголовки авторизации берём из запросов самой страницы и держим только в памяти вкладки.
 */

const authHeaders = {};

/** За сколько миллисекунд от открытия страницы что загрузилось. Для диагностики: видно, кого ждали. */
const loadTimes = {};
const noteLoadTime = step => {
  loadTimes[step] = loadTimes[step] || Date.now() - startedAt;
};

/** Какие заголовки страницы повторяем в своих запросах. */
const HEADERS_TO_KEEP = new Set([
  "authorization",
  "profile-id",
  "profile-type",
  "aid",
  "x-mes-hostid",
  "x-mes-subsystem",
  "x-mes-role",
  "x-mes-roleid",
]);

const nativeFetch = window.fetch.bind(window);

/** Адрес принадлежит API этого же сайта или реестру фото работ. */
const isApiUrl = u => {
  try {
    const x = new URL(u, location.href);
    const isPhotoWork = /(^|\.)mos\.ru$/.test(x.hostname) && (isPhotoStoreUrl(u) || isRegistryUrl(u));
    return isPhotoWork || (x.origin === location.origin && x.pathname.startsWith("/api/"));
  } catch {
    return false;
  }
};

/** Заголовки, с которыми сам МЭШ обращается к внеурочке: у этого раздела они могут быть свои. Ключа входа здесь нет. */
const clubHeaders = {};

/** Запомнить заголовок запроса страницы, если он нужен для наших запросов. url — куда страница обращалась. */
const learnHeader = (k, v, url) => {
  k = String(k).toLowerCase();
  if (isPhotoStoreUrl(url)) {
    return notePhotoStore(url, k, v); // ключ здесь — от одного файла, а не вход в МЭШ
  }
  if (isRegistryUrl(url)) {
    return noteRegistryHeader(k, v, url);
  }
  if (HEADERS_TO_KEEP.has(k) && k !== "authorization" && v && String(url).includes(CLUBS_API)) {
    const isNew = clubHeaders[k] !== String(v);
    clubHeaders[k] = String(v);
    if (isNew) {
      setTimeout(retryClubs, 300);
    }
    return;
  }
  if (String(url).includes(RESULTS_API)) {
    return noteResultsHeader(k, v); // общий вход по этому разделу не узнаём: ключ у него может быть свой
  }
  if (HEADERS_TO_KEEP.has(k) && v) {
    const was = isLoggedIn();
    authHeaders[k] = String(v);
    if (!was && isLoggedIn()) {
      setTimeout(onReady, 0);
    }
    if (k === "authorization" && sessionEnded && sessionEnded.token !== authHeaders[k]) {
      setTimeout(resumeSession, 0);
    }
  }
};

/** Знаем заголовки входа, значит, можно обращаться к API. */
const isLoggedIn = () => !!(authHeaders.authorization && authHeaders["profile-id"]);

// Страница входа и всё, что не кабинет учителя: панель сама складывается в кнопку и ничего не двигает.
// Открыта ли она в кабинете, помним отдельно (state.open), поэтому после входа всё вернётся как было.
const isGuestPage = () => {
  const cab = /^\/teacher(\/|$)/.test(location.pathname);
  return cab ? !isLoggedIn() && Date.now() - startedAt > 7000 : true;
};

const isPanelWanted = () => (isGuestPage() ? !!state.guestOpen : state.open);

// ===== src/page/base/session-end.js =====
/**
 * МЭШ закончил вход (ответ 401). Дальше не шлём ни одного запроса: они всё равно не пройдут,
 * а учителю показываем один понятный экран (mascot.js) вместо вечного «Считаю…».
 *
 * Оживаем сами, если страница получила новый ключ или её собственный запрос прошёл.
 */

let sessionEnded = null; // { at, token } — token только для сравнения, никуда не выводится

/** Для диагностики: когда и на каком запросе это случилось. Без ключа. */
let sessionEndInfo = null;

const requestTimes = []; // когда шли наши запросы, за последнюю минуту

/** Сколько минут назад истёк ключ по его собственной отметке; меньше нуля — ещё действует, null — не узнать. */
function tokenOverdueMinutes(token) {
  try {
    const part = token
      .replace(/^Bearer\s+/i, "")
      .split(".")[1]
      .replace(/-/g, "+")
      .replace(/_/g, "/");
    const { exp } = JSON.parse(atob(part));
    return typeof exp === "number" ? Math.round((Date.now() / 1000 - exp) / 60) : null;
  } catch {
    return null;
  }
}

/** Запомнить, что вход закончился. */
function onSessionEnd(token, url) {
  if (sessionEnded) {
    return;
  }
  sessionEnded = { at: Date.now(), token };
  sessionEndInfo = {
    at: new Date().toISOString(),
    url: redactUrl(url),
    minutes_since_page_opened: Math.round((Date.now() - startedAt) / 60000),
    token_overdue_minutes: tokenOverdueMinutes(token),
    our_requests_last_minute: requestTimes.filter(t => Date.now() - t < 60000).length,
  };
  setTimeout(render, 0);
}

/** Снова можно работать: загружаем то, что не успели. */
function resumeSession() {
  if (!sessionEnded) {
    return;
  }
  sessionEnded = null;
  classListAskedAt = 0;
  state.message = null;
  Object.values(markCounts).forEach(byPeriod =>
    Object.keys(byPeriod).forEach(k => byPeriod[k].err && delete byPeriod[k]),
  );
  if (Array.isArray(state.myClasses) && state.myClasses.some(l => l.err)) {
    state.myClasses = null;
  }
  // Идущая загрузка сама закончится ошибкой, после неё начинаем заново
  setTimeout(() => loadDay(true), state.loading ? 1500 : 0);
}

// ===== src/page/base/state.js =====
/**
 * Состояние программы.
 * state — память вкладки, после изменения нужно вызвать render().
 * settings — настройки учителя в localStorage, ключ «meshHelper:<profile-id>». Описание полей: docs/state-and-settings.md.
 * saveTabState — то, что должно пережить F5 (sessionStorage).
 */

/** Память вкладки. */
const state = {
  day: null,
  lessons: [],
  clubs: [],
  clubId: null, // открытое занятие внеурочки
  wantedClubId: null, // занятие дня, который сейчас загружается
  clubText: "", // текст ДЗ для него
  clubTarget: null, // день занятия, на которое ДЗ
  clubHomeworkOpen: false,
  students: {},
  forms: {},
  marks: {},
  marksLoadedAt: {},
  selectedLessonId: null,
  open: false,
  busy: false,
  loading: false,
  message: null,
  replies: {}, // недописанные ответы на работы: «задание|ученик» → текст
  homeworkEdit: null, // заданное ДЗ, которое сейчас меняют, см. homework/homework-edit.js
  closingPoint: null, // точка, у которой в строке открыто «сдал на»
  journalStale: false, // в МЭШ записали, а таблица на странице ещё старая
  slowLoad: false, // день грузится дольше пяти секунд
  lessonsList: false, // на «Уроках» последним был открыт список, а не урок
  checkOpen: null, // «группа|день», у которых в уроке открыта «Проверка»
  checkIfAny: false, // открыли не кнопкой, а следом за МЭШ: проверять нечего — остаются «Отметки»
  checkPart: null, // открытый столбец «Проверки»: "digital" — ЦДЗ, "photo" — за присланные работы
  checkComment: {}, // комментарии к ещё не отправленным отметкам, ключи как у checkChoice
  checkDone: null, // столбец, где «подряд» дошли до конца: показываем «Поставить» вместо списка
  checkOnly: null, // ключ столбца, где показаны только не сдавшие
  checkFormsOpen: false, // открыт выбор столбца для работ
  comment: null, // открытое поле комментария, см. journal/mark-comments.js
  checkPupil: null, // ученик, чья работа раскрыта в списке
  checkChoice: {}, // выбранное на «Проверке», ещё не в МЭШ: «группа|день|ученик» → отметка, "" — не ставить
  viewer: null, // проверка подряд, см. homework/photo-viewer.js
  readyOpen: null, // группа, для которой открыт список «Взять готовое»
  alsoFor: {}, // группа → каким ещё группам задать то же ДЗ
  worksLoading: null, // «Скачиваю 2 из 4…»
  goingTo: null, // название класса, который сейчас открываем вместо прежнего
  carriedClass: null, // класс с «Итогов», который покажет «Урок»
  dealOpen: null, // дело, у которого выдвинуты «Завтра» и «Убрать»
  laterOpen: null, // класс, у которого в «Делах» раскрыт список отложенных; "" — закрыла сама
  farPointsOpen: false, // в «Делах» раскрыты точки с далёким сроком
  quarterDeals: null, // что не сделано к концу четверти, см. todo/quarter-deals.js
  quarterDealsAt: 0,
  movedOpen: null, // ученик, у которого открыт «глазик» с отметками из другой группы
  countOpen: null, // ученик, у которого на «Итогах» открыто «Не считать»
  helpTopic: null, // открытая тема «Как пользоваться», "all" — список тем
  helpQuery: "",
  settingsOpen: null, // раскрытый раздел настроек
  settingsPage: null, // экран внутри настроек: "minimums", "paste", "passes"
  minimumsDraft: "", // текст в «Вставить списком»
  yearClassesLoading: false,
  yearClassesFailed: false,
  plan: null,
  undoStack: [],
  commandText: "",
  micOn: false,
  finalsConfirm: null, // группа, где кнопка итогов ждёт второго нажатия
  finalsChoice: null, // группа и период → ученик → { v, was }: что учитель выбрал в «Итогах»
  closingOpen: null, // группа, где «Четвертные» и «Умения» открыли сами, не дожидаясь конца четверти
  surveyOpen: null, // группа, для которой открыт список «Учебные умения»
  surveyEdit: null, // у кого раскрыты вопросы анкеты, см. learning-actions/survey-editor.js
  surveyChoice: null, // группа и период → ученик → { preset | own, was }
  calendarDraft: null, // правка учебного календаря, см. panel/school-calendar-card.js
};

state.absenceForAllLessons = false;

state.tab = "les";

/** У каждого учителя свои настройки, даже на одном компьютере. */
const settingsKey = () => (authHeaders["profile-id"] ? "meshHelper:" + authHeaders["profile-id"] : null);

let settingsText = null;
let settingsValue = {};
let settingsFresh = null; // ключ, для которого текст уже сверен в этом проходе кода

/**
 * Настройки текущего учителя. get() вызывается сотни раз за перерисовку, поэтому текст в localStorage
 * сверяем один раз за проход кода и разбираем, только если он другой (его может поменять и другая вкладка). Менять полученный объект можно, только если дальше идёт set().
 */
const settings = {
  get() {
    // сразу после F5 вход ещё не узнали, а ширина панели нужна: читаем настройки того, кто был в этой вкладке
    const k = settingsKey() || state.ownerKey;
    if (!k) {
      return {};
    }
    if (settingsFresh === k) {
      return settingsValue;
    }
    settingsFresh = k;
    queueMicrotask(() => (settingsFresh = null));
    const text = localStorage.getItem(k) || "{}";
    if (text !== settingsText) {
      settingsText = text;
      try {
        settingsValue = JSON.parse(text);
      } catch {
        settingsValue = {};
      }
    }
    return settingsValue;
  },
  set(o) {
    const k = settingsKey();
    if (k) {
      settingsText = JSON.stringify(o);
      settingsValue = o;
      try {
        localStorage.setItem(k, settingsText);
      } catch {}
    }
  },
};

// Вход узнали: подхватываем настройки именно этого учителя
function loadTeacherSettings() {
  const k = settingsKey();
  settingsFresh = settingsText = null;
  try {
    const old = localStorage.getItem("meshHelper");
    if (old && !localStorage.getItem(k)) {
      localStorage.setItem(k, old);
    }
    if (old) {
      localStorage.removeItem("meshHelper");
    }
  } catch {}
  if (state.ownerKey && state.ownerKey !== k) {
    state.undoStack = [];
    state.selectedLessonId = null;
    state.chosenDate = null;
  }
  state.ownerKey = k;
  state.absenceForAllLessons = !!settings.get().both;
  state.commandOpen = !!settings.get().cmd;
}

/** Сохранить то, что должно пережить F5. */
const saveTabState = () => {
  try {
    sessionStorage.setItem(
      "meshHelperTab",
      JSON.stringify({
        uid: state.ownerKey,
        day: today(),
        date: state.chosenDate,
        undo: state.undoStack.slice(-10),
        tab: state.tab,
        list: state.lessonsList,
        open: state.open,
        sel: state.selectedLessonId,
        club: state.clubId,
        clubText: state.clubText,
        checkChoice: state.checkChoice,
        checkComment: state.checkComment,
        perG: state.quarterGroupId,
        perAll: state.quarterShowAll,
        quarterDeals: state.quarterDeals,
        dealsAt: state.quarterDealsAt,
        asked: isJournalOpening(),
      }),
    );
  } catch {}
};

try {
  const t = JSON.parse(sessionStorage.getItem("meshHelperTab") || "null");
  if (t && t.day === today()) {
    state.ownerKey = t.uid;
    state.undoStack = t.undo || [];
    state.restored = true; // та же вкладка браузера в тот же день: продолжаем с того же места
    state.lessonsList = !!t.list;
    state.open = !!t.open;
    state.quarterGroupId = t.perG || null;
    state.quarterShowAll = !!t.perAll;
    state.quarterDeals = t.quarterDeals || null; // прежнее имя, deals, не берём: до 0.57.2 там бывали чужие средние
    state.quarterDealsAt = t.quarterDeals ? t.dealsAt || 0 : 0;
    state.reloadedForJournal = !!t.asked;
    state.tab = t.tab === "set" ? "les" : t.tab === "hw" ? "day" : t.tab || "les";
    state.selectedLessonId = t.sel || null;
    state.clubId = t.club || null;
    state.clubText = t.clubText || "";
    state.checkChoice = t.checkChoice || {};
    state.checkComment = t.checkComment || {};
    state.chosenDate = t.date || null;
  }
} catch {}

// ===== src/page/base/dom.js =====
/**
 * Мелочи для вёрстки. el("div", { className, onclick }, ...дети) — создаёт элемент; false и null среди детей пропускаются.
 */

/** Постоянные элементы панели. null, пока панель не создана. */
let ui = null;

/** Создать элемент рисунка SVG. */
const svgNode = (tag, a = {}, ...kids) => {
  const e = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [k, v] of Object.entries(a)) {
    e.setAttribute(k, v);
  }
  e.append(...kids.flat(Infinity).filter(Boolean));
  return e;
};

/** Создать элемент: атрибуты, обработчики on…, дети. Знаки вроде 📷 в тексте становятся иконками, см. icons.js. */
const el = (tag, props = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    k.startsWith("on") ? e.addEventListener(k.slice(2), v) : k in e && k !== "list" ? (e[k] = v) : e.setAttribute(k, v);
  }
  const shown = kids.flat(Infinity).filter(x => x != null && x !== false);
  e.append(
    ...shown
      .map(x => (typeof x === "string" ? withIcons(x) : x))
      .flat()
      .filter(x => x !== ""),
  );
  return e;
};

/** Строка сверху: где я сейчас. Нажатие возвращает на шаг назад. Такая же у открытого класса и урока. */
const screenTitle = (title, back) =>
  el(
    "div",
    { className: "nav" },
    el(
      "button",
      {
        className: "les",
        "aria-label": "Назад",
        title: "Назад",
        disabled: state.busy,
        onclick: back,
      },
      el("small", { "aria-hidden": "true" }, "←"),
      el("b", {}, title),
    ),
  );

/** Скопировать текст и показать сообщение. */
const copyText = async (t, m) => {
  try {
    await navigator.clipboard.writeText(t);
    state.message = { t: m };
  } catch {
    state.message = { bad: 1, t: "Не получилось скопировать. Выдели текст мышкой и нажми Ctrl + C." };
  }
  render();
};

// ===== src/page/base/icons.js =====
/**
 * Иконки программы: одна манера с Журнальчиком — тёмно-синяя обводка, как у его рук и ног, и голубая заливка.
 *
 * icon("mic", 22) — сама иконка. В текстах пишем знак (📷, ⏰…), а el() рисует вместо него иконку: так сообщение
 * остаётся обычной строкой. Цвета — переменные --icon и --icon-fill в panel.css: на синей кнопке иконка белая.
 */

const ICON_SIGNS = {
  "🎤": "mic",
  "📷": "camera",
  "📎": "clip",
  "⏰": "alarm",
  "⚠": "warning",
  "↶": "undo",
  "↻": "refresh",
  // у каждого знака одно значение: ← вернуться, ‹ › листать, ▾ ▴ раскрыть и свернуть
  "←": "back",
  "‹": "previous",
  "›": "next",
  "▾": "down",
  "▴": "up",
  "✓": "tick",
  "✕": "cross",
};

const ICON_SIGN = new RegExp(`(${Object.keys(ICON_SIGNS).join("|")})`, "u");

const iconPath = (d, width) => svgNode("path", width ? { d, "stroke-width": width } : { d });
const iconShape = (tag, attributes) => svgNode(tag, { class: "fill", ...attributes });

const ICONS = {
  mic: () => [
    iconShape("rect", { x: 8.3, y: 2.5, width: 7.4, height: 11.5, rx: 3.7 }),
    iconPath("M5 11.2a7 7 0 0 0 14 0M12 18.2v3.3M8.7 21.5h6.6"),
  ],
  say: () => [
    iconShape("path", {
      d: "M6 3.5h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-6.5L7 20.5v-4H6a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3z",
    }),
    iconPath("M7.5 8.3h9M7.5 11.7h5.5"),
  ],
  house: () => [
    iconShape("path", { d: "M4.5 11L12 4.5l7.5 6.5v8.5h-15z" }),
    svgNode("path", { d: "M10 19.5v-5h4v5", fill: "#fff" }),
  ],
  // домики переключателя урока: с галочкой — проверить, с плюсом — задать
  houseTick: () => [
    iconShape("path", { d: "M20 9.6L11.5 3 3 9.6v10.2h7" }),
    iconPath("M12.6 17.6l3.2 3.3 5.6-6.6", 2.4),
  ],
  housePlus: () => [
    iconShape("path", { d: "M20 9.6L11.5 3 3 9.6v10.2h8" }),
    iconPath("M17.4 13.6v7.4M13.7 17.3h7.4", 2.4),
  ],
  lock: () => [
    iconPath("M7.5 11V8a4.5 4.5 0 0 1 9 0v3"),
    iconShape("rect", { x: 4.8, y: 11, width: 14.4, height: 9.8, rx: 2.6 }),
    iconPath("M12 15v2", 2),
  ],
  photo: () => [
    iconShape("rect", { x: 3.2, y: 4, width: 17.6, height: 16, rx: 3 }),
    iconPath("M4 17l5-5 4 4 2.6-2.4 4.6 4.2"),
    svgNode("circle", { cx: 15.2, cy: 8.8, r: 1.5 }),
  ],
  tick: () => iconPath("M5 12.5l4.6 4.8L19 7", 3),
  cross: () => iconPath("M6.5 6.5l11 11M17.5 6.5l-11 11", 3),
  stop: () => iconShape("rect", { x: 5.5, y: 5.5, width: 13, height: 13, rx: 3 }),
  gear: () => [
    iconPath(
      "M12 3.4v2M12 18.6v2M3.4 12h2M18.6 12h2M5.9 5.9l1.4 1.4M16.7 16.7l1.4 1.4M5.9 18.1l1.4-1.4M16.7 7.3l1.4-1.4",
      2.9,
    ),
    iconShape("circle", { cx: 12, cy: 12, r: 6.3 }),
    svgNode("circle", { cx: 12, cy: 12, r: 2.3, fill: "#fff" }),
  ],
  question: () => [
    iconShape("circle", { cx: 12, cy: 12, r: 9.2 }),
    iconPath("M9.3 9.5a2.8 2.8 0 1 1 4.2 2.4c-1 .6-1.5 1.1-1.5 2.1M12 17v.01", 2.1),
  ],
  // как в журнале МЭШ: у ученика есть отметки из другой группы; закрыт — спрятаны, открыт — показаны
  eyeClosed: () =>
    iconPath("M3 9.5c2.4 3.6 5.4 5.4 9 5.4s6.6-1.8 9-5.4M12 14.9v3.4M6.7 13.4l-1.9 2.8M17.3 13.4l1.9 2.8", 2),
  eye: () => [
    iconShape("path", {
      d: "M2.5 12c2.6-4.4 5.8-6.6 9.5-6.6s6.9 2.2 9.5 6.6c-2.6 4.4-5.8 6.6-9.5 6.6S5.1 16.4 2.5 12z",
    }),
    svgNode("circle", { cx: 12, cy: 12, r: 2.9, fill: "#fff" }),
  ],
  pencil: () => [
    iconShape("path", { d: "M4 20l1.2-4.6L16 4.6a2 2 0 0 1 2.9 0l.6.6a2 2 0 0 1 0 2.9L8.7 18.8z" }),
    iconPath("M14 6.7l3.4 3.4"),
  ],
  plus: () => iconPath("M12 5.5v13M5.5 12h13", 2.4),
  close: () => iconPath("M6.5 6.5l11 11M17.5 6.5l-11 11", 2.2),
  alarm: () => [
    iconPath("M7 19.2l-1.7 2M17 19.2l1.7 2M2.9 6.8a11 11 0 0 1 4-3.7M21.1 6.8a11 11 0 0 0-4-3.7"),
    iconShape("circle", { cx: 12, cy: 13, r: 7.8 }),
    iconPath("M12 8.6V13l3 2"),
  ],
  camera: () => [
    iconPath("M8.3 7l1.4-2.6h4.6L15.7 7"),
    iconShape("rect", { x: 2.8, y: 7, width: 18.4, height: 13, rx: 3 }),
    svgNode("circle", { cx: 12, cy: 13.4, r: 3.5, fill: "#fff" }),
  ],
  cameraplus: () => [
    iconPath("M8.3 7l1.4-2.6h4.6L15.7 7"),
    iconShape("rect", { x: 2.8, y: 7, width: 18.4, height: 13, rx: 3 }),
    iconPath("M12 10.2v6.4M8.8 13.4h6.4", 2),
  ],
  eraser: () => [
    iconShape("path", { d: "M4.2 14.6L13.6 5a2 2 0 0 1 2.8 0l3.4 3.4a2 2 0 0 1 0 2.8l-8 8H8.2l-4-4z" }),
    iconPath("M9.2 9.6l6 6M8 20h12"),
  ],
  clip: () =>
    iconPath(
      "M19.5 11l-7.8 7.8a4.6 4.6 0 0 1-6.5-6.5l8.1-8.1a3.1 3.1 0 0 1 4.4 4.4l-7.9 7.9a1.5 1.5 0 0 1-2.2-2.2l6.9-6.9",
    ),
  calendar: () => [
    iconShape("rect", { x: 3.2, y: 5, width: 17.6, height: 15.6, rx: 3 }),
    iconPath("M3.6 10.2h16.8M8 2.8v4M16 2.8v4"),
  ],
  back: () => iconPath("M10.5 5.5L4 12l6.5 6.5M4.5 12H20", 2.2),
  previous: () => iconPath("M14.5 5.5L8 12l6.5 6.5", 2.4),
  next: () => iconPath("M9.5 5.5L16 12l-6.5 6.5", 2.4),
  down: () => iconPath("M5.5 9l6.5 6.5L18.5 9", 2.4),
  up: () => iconPath("M5.5 15.5L12 9l6.5 6.5", 2.4),
  open: () => iconPath("M9.5 5.5L16 12l-6.5 6.5", 2), // строка списка открывается; бледнее листания
  undo: () => iconPath("M8.5 4.5L4 9l4.5 4.5M4.5 9h9.2a5.6 5.6 0 0 1 0 11.2H8.5", 2),
  refresh: () => iconPath("M19.5 12a7.5 7.5 0 1 1-2.3-5.4M19.6 3.2v4.2h-4.2", 2),
  warning: () => [iconShape("path", { d: "M12 4L21 19.6H3z" }), iconPath("M12 10v4M12 16.8v.01", 2)],
};

/** Иконка. Без size — по высоте строки. */
function icon(name, size) {
  // фотоаппарат сам несёт смысл, остальные стоят рядом с подписью
  const meaning = name === "camera" ? { role: "img", "aria-label": "нужно фото" } : { "aria-hidden": "true" };
  return svgNode(
    "svg",
    { viewBox: "0 0 24 24", class: `ic ic-${name}`, ...meaning, ...(size && { width: size, height: size }) },
    ICONS[name](),
  );
}

/** Знак рисунком. «✓» и «✕» несут смысл, поэтому сам знак остаётся в тексте невидимым: его прочтёт экранный диктор. */
function drawSign(part) {
  const name = ICON_SIGNS[part];
  if (!/^(tick|cross)$/.test(name)) {
    return name ? icon(name) : part;
  }
  const sign = document.createElement("span");
  const text = document.createElement("span");
  sign.className = "sign";
  text.textContent = part;
  sign.append(icon(name), text);
  return sign;
}

/** Текст, где вместо знаков иконки. «×» меняем, только если это вся надпись кнопки: «5×2» — просто текст. */
const withIcons = text =>
  text === "×" ? icon("close") : ICON_SIGN.test(text) ? text.split(ICON_SIGN).map(drawSign) : text;

// ===== src/page/mesh-api/redact.js =====
/**
 * Очистка данных для отчётов: убираем ключи входа, имена и номера учеников.
 */

const SECRET_KEYS =
  /teacher_?name|token|auth|cookie|passw|session|snils|phone|email|birth|(last|first|middle|user|short|full)_?name|fio|login|ispp|^age$|^sex$|parents|mentors/i;

const PUPIL_KEYS = /student|pupil|person/i;

/** Копия данных без ключей, имён и номеров; длинные списки укорочены. */
function redact(v, key = "") {
  if (Array.isArray(v)) {
    const limit =
      v.length <= 12 && v.every(x => x && (x.question_id || x.question_group_id || x.answer_id || x.period_id))
        ? 12
        : 3; // анкета нужна целиком
    const a = v.slice(0, limit).map(x => redact(x, key));
    if (v.length > limit) {
      a.push(`…ещё ${v.length - limit}`);
    }
    return a;
  }
  if (v && typeof v === "object") {
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, SECRET_KEYS.test(k) ? "<скрыто>" : redact(x, k)]));
  }
  if (PUPIL_KEYS.test(key) && v != null) {
    return "<ученик>";
  }
  if (typeof v === "string") {
    return /^eyJ/.test(v) ? "<скрыто>" : v.length > 300 ? v.slice(0, 300) + "…" : v;
  }
  return v;
}

const redactText = s => {
  if (typeof s !== "string") {
    return s == null ? null : "<не текст>";
  }
  if (!s) {
    return null;
  }
  try {
    return redact(JSON.parse(s));
  } catch {
    return "<не JSON, " + s.length + " симв.>";
  }
};

const redactUrl = u => {
  const x = new URL(u, location.href);
  for (const k of [...x.searchParams.keys()]) {
    if (SECRET_KEYS.test(k) || PUPIL_KEYS.test(k)) {
      x.searchParams.set(k, "HIDDEN");
    }
  }
  return x.pathname + x.search;
};

// ===== src/page/mesh-api/samples.js =====
/**
 * Образцы запросов самого МЭШ. По ним узнаём формат, если он нам ещё неизвестен. Всё проходит через redact().
 */

const surveyRequests = []; // последние запросы анкеты «Учебные умения»

let recording = null; // массив записей, пока включена запись

// Настоящее ДЗ, заданное в самом МЭШ, запоминаем как образец без всяких кнопок (без ключа и имён)
const isHomeworkRequest = (m, u) =>
  m !== "GET" && isApiUrl(u) && /homework/i.test(new URL(u, location.href).pathname) && !/homework_absences/.test(u);

const isFinalMarkRequest = (m, u) =>
  m !== "GET" && isApiUrl(u) && /final_mark|attestation/i.test(new URL(u, location.href).pathname);

const isMarkRequest = (m, u) => m === "POST" && isApiUrl(u) && /\/marks$/.test(new URL(u, location.href).pathname);

/** Нужен ли образец этого запроса. */
const isWorthSampling = (m, u) =>
  (m === "POST" && isApiUrl(u) && /\/mark\/by_student_work\//.test(u)) ||
  isMarkRequest(m, u) ||
  isSurveyRequest(u) ||
  (learningForm && m !== "GET" && isApiUrl(u)) ||
  isHomeworkRequest(m, u) ||
  isFinalMarkRequest(m, u) ||
  (m === "POST" && isApiUrl(u) && /\/homework_absences$/.test(new URL(u, location.href).pathname)) ||
  (m === "POST" && isApiUrl(u) && /\/attachments$/.test(new URL(u, location.href).pathname)) ||
  (recording && isApiUrl(u) && (m !== "GET" || /homework|attendanc|absence|\/ec\//i.test(u)));

/** Сохранить образец запроса, если он нам нужен. */
function saveSample(method, url, body, status, resp) {
  if (/\/mark\/by_student_work\//.test(url)) {
    status < 300 && learnRegistryMark(url, body);
    return;
  }
  if (isMarkRequest(method, url) && status < 300) {
    learnWordMark(body);
  }
  if (isSurveyRequest(url)) {
    if (method !== "GET" && status < 300) {
      onSurveySavedInMesh();
    }
    surveyRequests.push({ method, url: redactUrl(url), body: redactText(body), status, response: redactText(resp) });
    if (surveyRequests.length > 6) {
      surveyRequests.shift();
    }
  }
  if (learningForm && method !== "GET" && !isFinalMarkRequest(method, url) && !isHomeworkRequest(method, url)) {
    learningRequests.push({ method, url: redactUrl(url), body: redactText(body), status, response: redactText(resp) });
    if (learningRequests.length > 6) {
      learningRequests.shift();
    }
  }
  if (isFinalMarkRequest(method, url) && status < 300) {
    const o = settings.get();
    o.finSample = [
      ...(o.finSample || []),
      { method, url: redactUrl(url), body: redactText(body), status, response: redactText(resp) },
    ].slice(-4);
    settings.set(o);
    render();
  }
  if (
    method === "POST" &&
    /\/homework_absences$/.test(new URL(url, location.href).pathname) &&
    status < 300 &&
    typeof body === "string"
  ) {
    try {
      const b = JSON.parse(body);
      if (b && b.group_id) {
        const o = settings.get();
        o.nohwTpl = b;
        settings.set(o);
        Object.keys(homeworkInfo).forEach(k => homeworkInfo[k].p || delete homeworkInfo[k]);
        render();
      }
    } catch {}
  }
  if (
    method === "POST" &&
    /\/attachments$/.test(new URL(url, location.href).pathname) &&
    body instanceof FormData &&
    status < 300
  ) {
    const k = [...body.entries()].filter(([, v]) => v instanceof Blob).map(([n]) => n)[0];
    if (k) {
      const o = settings.get();
      o.attKey = k;
      settings.set(o);
    }
  }
  if (isHomeworkRequest(method, url) && status < 300) {
    const o = settings.get();
    o.hwSample = [
      ...(o.hwSample || []),
      { method, url: redactUrl(url), body: redactText(body), status, response: redactText(resp) },
    ].slice(-2);
    delete o.hwSent;
    settings.set(o);
    Object.keys(homeworkInfo).forEach(k => homeworkInfo[k].p || delete homeworkInfo[k]);
    render();
  }
  if (!recording || recording.length >= 40) {
    return;
  }
  recording.push({ method, url: redactUrl(url), body: redactText(body), status, response: redactText(resp) });
  render();
}

// ===== src/page/mesh-api/schedule-samples.js =====
/**
 * Из чего МЭШ собирает своё расписание. Уроки мы читаем сами, а внеурочку («вн»), кружки и выездные мероприятия он
 * берёт другими запросами. Их вид нигде не описан, поэтому запоминаем образцы для отчёта: без имён, только в памяти.
 */

/** Адрес без номеров → { url, count, example }. */
const scheduleSources = new Map();

const EXTRA_SCHEDULE = /(^|[/_])(ec|ae)_|additional_education|event|excurs|trip|activit|measure/i;

/** Имена в свободном тексте: «Иванова Ольга Петровна», «Иванова О.П.». Поля с именами убирает redact. */
const hidePeople = text =>
  text
    .replace(/[А-ЯЁ][а-яё-]+ [А-ЯЁ][а-яё]+ [А-ЯЁ][а-яё]+(вич|вна|ична|оглы|кызы)(?![а-яё])/g, "<имя>")
    .replace(/[А-ЯЁ][а-яё-]+ [А-ЯЁ]\. ?[А-ЯЁ]\./g, "<имя>");

/** Запомнить ответ, который МЭШ получил на странице расписания. */
function noteScheduleSource(url, text) {
  if (!/schedule/.test(location.pathname) || scheduleSources.size > 40) {
    return;
  }
  const u = new URL(url, location.href);
  const path = u.pathname.replace(/\d{3,}/g, "N");
  const known = scheduleSources.get(path);
  if (known && (known.count > 0 || !text)) {
    return; // образец уже есть; пустой ответ за другую неделю заменяем полным
  }
  let count = null;
  let example = null;
  try {
    const d = JSON.parse(text);
    const list = asList(d);
    count = list.length;
    if (EXTRA_SCHEDULE.test(u.pathname)) {
      example = JSON.parse(hidePeople(JSON.stringify(redact(list.length ? list.slice(0, 2) : d))));
    }
  } catch {}
  scheduleSources.set(path, { url: redactUrl(u.href), count, ...(example && { example }) });
}

/**
 * Проверка ДЗ в МЭШ: баллы за цифровое задание (ЦДЗ) и фото, которые прислали ребята. Из каких запросов она
 * собирается, ещё не знаем, поэтому на её страницах запоминаем образец каждого ответа. Имена, номера и ссылки скрыты.
 */
const homeworkSources = new Map();

const isHomeworkPage = () =>
  /homework|home-?tasks/i.test(location.pathname) ||
  !!document.evaluate(
    "//*[self::h1 or self::h2 or self::h3 or self::div or self::span][starts-with(normalize-space(text()), 'Домашнее задание ')]",
    document.body,
    null,
    XPathResult.FIRST_ORDERED_NODE_TYPE,
    null,
  ).singleNodeValue;

/** Без имён в тексте и названиях файлов; у ссылок остаётся только путь, ключ доступа к файлу не нужен. */
const cleanExample = value =>
  JSON.parse(
    hidePeople(JSON.stringify(redact(value)))
      .replace(/\?[^"\s]*(?=")/g, m => (m.length > 12 ? "?<скрыто>" : m))
      .replace(/(\/original\/)[^"]*/g, "$1<файл>")
      .replace(/("[a-z_]*file_?name"\s*:\s*")[^"]*?(\.\w{2,5})?"/gi, '$1<файл>$2"'),
  );

const isTaskPage = () => /home-?tasks?\b/i.test(location.pathname);

// служебное: есть на каждой странице и к проверке ДЗ не относится
const NOT_HOMEWORK =
  /avatar|\/news\/|notification|teacher_profiles|student_profiles|school_settings|class_levels|academic_years|lesson_plans|thematic_frames|metric|statist/i;

// у цифрового и обычного задания ответы одних и тех же запросов разные: образец нужен от каждой открытой страницы
const DIFFERS_BY_TASK = /homework|mark|control_form|result|test|exam|answer|score|material|training|variant/i;

function noteHomeworkSource(method, url, text, body) {
  if (homeworkSources.size > 60 || !(recording || isHomeworkPage())) {
    return;
  }
  const u = new URL(url, location.href);
  if (NOT_HOMEWORK.test(u.pathname)) {
    return;
  }
  const task = DIFFERS_BY_TASK.test(u.pathname) && (/home-?tasks?\/(\d+)/i.exec(location.pathname) || [])[1];
  const host = u.origin === location.origin ? "" : u.host;
  const key = [method, host + u.pathname.replace(/[0-9a-f]{8}-[0-9a-f-]{20,}|\d{3,}/gi, "N"), task && "ДЗ " + task]
    .filter(Boolean)
    .join(" ");
  const known = homeworkSources.get(key);
  if (known && known.count !== 0) {
    return;
  }
  try {
    const d = JSON.parse(text);
    // самые полные записи: у тех, кто ничего не делал, поля пустые
    const list = [...asList(d)].sort((a, b) => JSON.stringify(b).length - JSON.stringify(a).length);
    const example = cleanExample(list.length ? list.slice(0, 2) : d);
    const isLong = JSON.stringify(example).length > 6000;
    homeworkSources.set(key, {
      url: host + redactUrl(u.href),
      count: list.length,
      ...(typeof body === "string" && { body: redactText(body) }),
      example: isLong ? cleanExample(list[0] || Object.keys(d)) : example,
    });
  } catch {}
}

/** Откуда страница проверки ДЗ берёт всё остальное: фото, окно с баллами. Только адреса, без номеров и ключей. */
const homeworkAddresses = new Set();

function watchHomeworkAddresses() {
  const note = entry => {
    learnFilePlace(entry.name);
    const u = new URL(entry.name, location.href);
    if (
      !isTaskPage() ||
      homeworkAddresses.size > 60 ||
      !/^https?:$/.test(u.protocol) ||
      /\.(js|css|woff2?|svg|ico|map)$|yandex|\/fonts?\//i.test(u.host + u.pathname) ||
      NOT_HOMEWORK.test(u.pathname)
    ) {
      return;
    }
    const path = decodeURIComponent(u.pathname)
      .replace(/[0-9a-f]{8}-[0-9a-f-]{20,}|\d{3,}/gi, "N")
      .replace(/(\/original\/).*/, "$1<файл>");
    const keys = [...u.searchParams.keys()].join(",");
    homeworkAddresses.add(`${entry.initiatorType} ${u.host}${path}${keys ? "?" + keys : ""}`);
  };
  try {
    new PerformanceObserver(list =>
      list.getEntries().forEach(e => {
        try {
          note(e);
        } catch {}
      }),
    ).observe({ type: "resource", buffered: true });
  } catch {}
}

// ===== src/page/mesh-api/lesson-themes.js =====
/**
 * Тема урока (theme_frame_integration_id). Без неё МЭШ не принимает отметку, а прямого запроса для неё нет,
 * поэтому собираем темы из ответов, которые страница и так получает.
 */

// Тему урока узнаём из того, что МЭШ сам показывает странице: урок → номер темы. Только в памяти.
const themeByLesson = {};
const seenResponses = [];
const seenWorkForms = [];
const siteMarksRequests = new Map(); // набор параметров → пример адреса, для отчёта

let scheduleFlags = {}; // какие подробности сайт запрашивает у расписания

const themeIdIn = v => (v && (v.theme_frame_integration_id || v.topic_theme_frame_integration_id)) || null;

/** Запомнить тему урока. */
function rememberTheme(lid, t) {
  if (lid && t) {
    (themeByLesson[lid] = themeByLesson[lid] || new Set()).add(String(t));
  }
}

/** Тема урока, если она уже встречалась. */
const themeOfLesson = lid => (themeByLesson[lid] && themeByLesson[lid].size === 1 ? +[...themeByLesson[lid]][0] : null);

/** Разобрать ответ МЭШ: темы, периоды, отметки за период. */
function studyResponse(method, url, text) {
  if (!text || text.length > 6e6) {
    return;
  }
  if (method === "GET") {
    noteScheduleSource(url, text);
    try {
      noteHomeworkSource(method, url, text);
    } catch {}
  }
  const u = new URL(url, location.href);
  if (!u.pathname.startsWith("/api/ej/")) {
    return;
  }
  // отметки учеников, а не группы: так МЭШ открывает «глазик» у переведённых
  if (method === "GET" && /\/marks$/.test(u.pathname) && !u.searchParams.has("schedule_lesson_id")) {
    const shape = [...u.searchParams.keys()].sort().join(",");
    siteMarksRequests.set(shape, redactUrl(url));
  }
  let d;
  try {
    d = JSON.parse(text);
  } catch {
    return;
  }
  if (method === "GET") {
    if (/\/schedule_items$/.test(u.pathname)) {
      u.searchParams.forEach((v, k) => {
        if (k.startsWith("with_")) {
          scheduleFlags[k] = v;
        }
      });
    }
    if (/\/control_forms$/.test(u.pathname) && u.searchParams.get("subject_id")) {
      seenWorkForms.push({
        subject: u.searchParams.get("subject_id"),
        level: u.searchParams.get("education_level_id"),
        d: asList(d),
      });
    }
    if (/\/homeworks(\/\d+)?$/.test(u.pathname)) {
      noteHomeworkLessons(Array.isArray(d) || d.items || d.data ? asList(d) : [d]);
    }
    if (/theme|control_form_id/.test(text)) {
      seenResponses.push({ url, d });
      if (seenResponses.length > 60) {
        seenResponses.shift();
      }
    }
  }
  if (method === "POST" && /\/marks$/.test(u.pathname) && d && d.subject_id && d.control_form_id) {
    const o = settings.get();
    (o.forms = o.forms || {})[d.subject_id] = d.control_form_id;
    settings.set(o);
  }
  if (method === "POST" && /\/marks$/.test(u.pathname) && d && themeIdIn(d) && d.schedule_lesson_id) {
    saveTheme(d.schedule_lesson_id, +themeIdIn(d));
    delete state.marksLoadedAt[d.schedule_lesson_id];
  }
  if (/final/i.test(u.pathname)) {
    learnFinalMarks(d, url);
  }
  if (method === "GET" && /period/i.test(url + text.slice(0, 4000))) {
    learnPeriods(d);
  }
  if (method === "GET" && /attestation_periods/i.test(u.pathname)) {
    learnAttestation(d);
  }
  if (method === "GET" && /\/attestation_fixation$/.test(u.pathname)) {
    learnFixation(d);
  }
  if (method === "GET" && /\/class_units(\/\d+)?$/.test(u.pathname)) {
    learnClassUnits(d);
  }
  if (method === "GET" && /attestation/i.test(u.pathname) && attestationSamples.length < 4) {
    attestationSamples.push({ url: redactUrl(url), example: redact(asList(d)[0] || d) });
  }
  const isSched = /\/schedule_items$/.test(u.pathname);
  for (const x of asList(d).concat(d && !Array.isArray(d) ? [d] : [])) {
    if (!x || typeof x !== "object") {
      continue;
    }
    if (x.schedule_lesson_id && x.deleted_by == null) {
      rememberTheme(x.schedule_lesson_id, themeIdIn(x));
    } else if (isSched && x.id) {
      rememberTheme(x.id, themeFromScheduleItem(x));
    }
  }
}

/** Обойти все вложенные объекты ответа. */
const walkObjects = (v, f) => {
  if (v && typeof v === "object") {
    if (!Array.isArray(v)) {
      f(v);
    }
    for (const x of Object.values(v)) {
      walkObjects(x, f);
    }
  }
};

const seenMarksByLesson = {}; // урок → «сырые» отметки, которые читал сам помощник

// Точное совпадение: объект с темой, где указан один из номеров именно этого урока
function findExactTheme(l) {
  const saved = (settings.get().themes || {})[l.id];
  if (saved) {
    return saved;
  }
  const one = themeOfLesson(l.id);
  if (one) {
    return one;
  }
  const ids = new Set([l.raw.id, l.raw.calendar_lesson_id, l.raw.lesson_id].filter(Boolean).map(String));
  const got = new Set();
  for (const { d } of seenResponses) {
    walkObjects(d, o => {
      const t = themeIdIn(o);
      if (t && Object.entries(o).some(([k, v]) => /(^id|lesson_id|item_id)$/.test(k) && ids.has(String(v)))) {
        got.add(String(t));
      }
    });
  }
  return got.size === 1 ? +[...got][0] : null;
}

// Темы, которые уже встречаются в журнале этого класса: выбирает человек, не программа
function themeChoices(l) {
  const m = new Map();
  const day = s => {
    const x = String(s || "").match(/^(\d\d)\.(\d\d)\.(\d{4})/);
    return x ? x[3] + "-" + x[2] + "-" + x[1] : "";
  };
  const once = new Set();
  const add = o => {
    const t = +themeIdIn(o);
    if (
      !t ||
      o.deleted_by != null ||
      !o.student_profile_id ||
      String(o.group_id) !== String(l.groupId) ||
      once.has(o.id)
    ) {
      return;
    }
    once.add(o.id);
    const e = m.get(String(t)) || { t: +t, n: 0, last: "" };
    e.n++;
    if (day(o.date) > e.last) {
      e.last = day(o.date);
    }
    m.set(String(t), e);
  };
  seenResponses.forEach(x => walkObjects(x.d, add));
  Object.values(seenMarksByLesson).flat().forEach(add);
  const name = t => {
    let nm = "";
    for (const { d } of seenResponses) {
      walkObjects(d, o => {
        if (nm) {
          return;
        }
        const own = String(themeIdIn(o) || "") === String(t) || String(o.integration_id || o.id || "") === String(t);
        const v =
          own && (o.theme_name || o.module_name || o.title || o.caption || (o.student_profile_id ? "" : o.name));
        if (typeof v === "string" && v.length > 3) {
          nm = v;
        }
      });
    }
    return nm;
  };
  return [...m.values()]
    .sort((a, b) => b.last.localeCompare(a.last))
    .map(e => ({
      t: e.t,
      label: `${name(e.t) || "Тема " + e.t} · отметок ${e.n}, последняя ${e.last.split("-").reverse().slice(0, 2).join(".")}`,
    }));
}

/** Запомнить тему, которую выбрал учитель, до конца дня. */
function saveTheme(lid, t) {
  const o = settings.get();
  if (!o.themes || o.themesDay !== today()) {
    o.themes = {};
    o.themesDay = today();
  }
  o.themes[lid] = t;
  settings.set(o);
}

// Для отчёта: в каких ответах сайта встречается этот номер темы
function findThemeOccurrences(t) {
  const out = [];
  for (const { url, d } of seenResponses) {
    const paths = new Set();
    const walk = (v, p) => {
      if (paths.size > 5) {
        return;
      }
      if (v && typeof v === "object") {
        for (const [k, x] of Object.entries(v)) {
          walk(x, p + (Array.isArray(v) ? "[]" : "." + k));
        }
      } else if (String(v) === String(t)) {
        paths.add(p);
      }
    };
    walk(d, "");
    if (paths.size) {
      out.push({ url: redactUrl(url), paths: [...paths] });
    }
  }
  return out;
}

// Номер темы: сначала в планах урока, потом в любом месте данных урока — но только если он там один
function themeFromScheduleItem(i) {
  const p = (i.lesson_plan_items || []).find(x => themeIdIn(x));
  if (p) {
    return +themeIdIn(p);
  }
  const all = new Set();
  const walk = v => {
    if (v && typeof v === "object") {
      for (const [k, x] of Object.entries(v)) {
        if (/^(topic_)?theme_frame_integration_id$/.test(k) && x) {
          all.add(String(x));
        } else {
          walk(x);
        }
      }
    }
  };
  walk(i);
  return all.size === 1 ? +[...all][0] : null;
}

/** Подробные данные урока со всеми вложениями. */
async function loadGroupScheduleItem(l) {
  const d = asList(
    await api("GET", PLAN_API + "/schedule_items", {
      q: {
        ...scheduleFlags,
        academic_year_id: academicYearId(),
        group_ids: l.groupId,
        from: state.day,
        to: state.day,
        with_group_class_subject_info: true,
        with_lesson_info: true,
        with_course_calendar_info: true,
        page: 1,
        per_page: 100,
      },
    }),
  );
  return d.find(x => x.id === l.id) || null;
}

// ===== src/page/mesh-api/network-hooks.js =====
/**
 * Перехват fetch и XMLHttpRequest страницы. Только чтение: узнаём заголовки входа, темы, периоды, итоги. Запросы сайта не меняем.
 */

/** Запрос самой страницы к журналу прошёл: значит, вход снова действует. */
const onSiteRequestOk = (method, url) => {
  noteSiteRead(url);
  noteSiteWrite(method, url);
  if (sessionEnded && new URL(url, location.href).pathname.startsWith("/api/ej/")) {
    resumeSession();
  }
};

/** Замена window.fetch: пропускает запрос дальше и читает копию ответа. */
const hookedFetch = function (input, init) {
  const url = input instanceof Request ? input.url : String(input);
  let api = false;
  let method = "GET";
  let bodyP = null;
  try {
    api = isApiUrl(url);
    if (api) {
      method = String((init && init.method) || (input instanceof Request && input.method) || "GET").toUpperCase();
      if (input instanceof Request) {
        input.headers.forEach((v, k) => learnHeader(k, v, url));
      }
      if (init && init.headers) {
        new Headers(init.headers).forEach((v, k) => learnHeader(k, v, url));
      }
      if (isWorthSampling(method, url)) {
        bodyP =
          init && init.body != null
            ? Promise.resolve(init.body)
            : input instanceof Request
              ? input.clone().text()
              : Promise.resolve(null);
      }
    }
  } catch {
    /* не мешаем сайту */
  }
  const p = nativeFetch(input, init);
  if (isTaskPage() && (!api || method !== "GET")) {
    // на проверке ДЗ образец нужен и от других разделов МЭШ: баллы ЦДЗ приходят не из журнала
    const how = String((init && init.method) || (input instanceof Request && input.method) || "GET").toUpperCase();
    p.then(async x => {
      if (x.ok && /json/i.test(x.headers.get("content-type") || "")) {
        noteHomeworkSource(how, url, await x.clone().text(), init && init.body);
      }
    }).catch(() => {});
  }
  if (api) {
    p.then(async x => {
      if (x.ok) {
        onSiteRequestOk(method, url);
        studyResponse(method, url, await x.clone().text());
      }
    }).catch(() => {});
  }
  if (bodyP) {
    p.then(async r => {
      const [b, t] = await Promise.all([bodyP, r.clone().text()]);
      saveSample(method, url, b, r.status, t);
    }).catch(() => {});
  }
  return p;
};

// Счётчик посещений Яндекса (Метрика) получает обычный fetch мимо нас: иначе его отказы браузер записывает в «Ошибки» Журнальчика
let currentFetch = hookedFetch;

const isCalledByMetrika = () => /\/\/mc\.yandex|\/metrika\//i.test(String(new Error().stack));

try {
  Object.defineProperty(window, "fetch", {
    configurable: true,
    enumerable: true,
    get: () => (isCalledByMetrika() ? nativeFetch : currentFetch),
    set: v => {
      currentFetch = v;
    },
  });
} catch {
  window.fetch = hookedFetch;
}

const xhrProto = XMLHttpRequest.prototype;
const nativeOpen = xhrProto.open;
const nativeSetHeader = xhrProto.setRequestHeader;
const nativeSend = xhrProto.send;
const xhrMeta = new WeakMap();

xhrProto.open = function (m, u) {
  xhrMeta.set(this, { m: String(m).toUpperCase(), u: String(u) });
  return nativeOpen.apply(this, arguments);
};

xhrProto.setRequestHeader = function (k, v) {
  const q = xhrMeta.get(this);
  if (q && isApiUrl(q.u)) {
    learnHeader(k, v, q.u);
  }
  return nativeSetHeader.apply(this, arguments);
};

xhrProto.send = function (b) {
  const q = xhrMeta.get(this);
  if (q && isWorthSampling(q.m, q.u)) {
    this.addEventListener("load", () => {
      let t = null;
      try {
        t = typeof this.response === "string" ? this.response : JSON.stringify(this.response);
      } catch {}
      saveSample(q.m, q.u, b, this.status, t);
    });
  }
  if (q && isTaskPage() && (!isApiUrl(q.u) || q.m !== "GET")) {
    this.addEventListener("load", () => {
      try {
        const t = typeof this.response === "string" ? this.response : JSON.stringify(this.response);
        this.status < 300 && noteHomeworkSource(q.m, q.u, t, b);
      } catch {}
    });
  }
  if (q && isApiUrl(q.u)) {
    this.addEventListener("load", () => {
      if (this.status < 300) {
        onSiteRequestOk(q.m, q.u);
        try {
          studyResponse(q.m, q.u, typeof this.response === "string" ? this.response : JSON.stringify(this.response));
        } catch {}
      }
    });
  }
  return nativeSend.apply(this, arguments);
};

// ===== src/page/mesh-api/client.js =====
/**
 * Запросы к API МЭШ. Чтение повторяется при временных сбоях, запись не повторяется никогда.
 */

let lastFailure = null;

const SESSION_END_TEXT = "вход закончился: обнови страницу МЭШ и войди снова";

/** Ошибка с понятным учителю текстом. status = 0, если ответа не было. */
class MeshError extends Error {
  constructor(m, status) {
    super(m);
    this.status = status;
  }
}

// Чтение при временном сбое сервера (нет ответа, 502–504) повторяем сами. Запись не повторяем никогда
const isTemporaryFailure = e => e.status === 0 || e.status === 429 || (e.status >= 502 && e.status <= 504);

// Сколько ждать ответа. Зависшее чтение выгоднее быстро бросить и спросить снова, запись не повторяем и ждём долго
const READ_WAIT = [8000, 12000, 20000];
const WRITE_WAIT = 20000;

async function api(method, path, o) {
  for (let n = 0; ; n++) {
    if (sessionEnded) {
      throw new MeshError(SESSION_END_TEXT, 401);
    }
    const token = authHeaders.authorization;
    try {
      return await requestOnce(method, path, { ...o, wait: method === "GET" ? READ_WAIT[n] : WRITE_WAIT });
    } catch (e) {
      if (e.status === 401 && token === authHeaders.authorization) {
        // Анкета живёт в другом разделе МЭШ, её отказ ещё не значит, что закончился весь вход
        if (!path.startsWith("/api/ej/")) {
          throw e;
        }
        if (await isSessionOver(path)) {
          onSessionEnd(token, path);
          throw e;
        }
        throw new MeshError("МЭШ не принял этот запрос (401), хотя вход действует", 400);
      }
      if (e.status === 401 && method === "GET" && n < 2) {
        continue; // пока ждали ответа, страница получила новый ключ
      }
      if (method !== "GET" || n > 1 || !isTemporaryFailure(e)) {
        throw e;
      }
      await new Promise(z => setTimeout(z, [1200, 3500][n]));
    }
  }
}

let sessionProbe = null;

/**
 * Правда ли закончился вход. МЭШ отвечает 401 и тогда, когда ему не понравился один запрос, а закрывать из-за него
 * всю программу нельзя. Поэтому переспрашиваем тем запросом, который точно умеем: расписание на сегодня.
 */
function isSessionOver(path) {
  if (path === PLAN_API + "/schedule_items") {
    return true;
  }
  const q = { academic_year_id: academicYearId(), teacher_id: authHeaders["profile-id"], from: today(), to: today() };
  sessionProbe =
    sessionProbe ||
    requestOnce("GET", PLAN_API + "/schedule_items", { q, wait: READ_WAIT[0] })
      .then(
        () => false,
        e => e.status === 401,
      )
      .finally(() => {
        sessionProbe = null;
      });
  return sessionProbe;
}

/** Один запрос к API. method, path, { q — параметры адреса, body, sub — раздел МЭШ, only — ровно эти заголовки }. */
async function requestOnce(method, path, { q, body, sub = "journalw", extra, only, wait = WRITE_WAIT } = {}) {
  const u = new URL(path, location.origin);
  Object.entries(q || {}).forEach(([k, v]) => u.searchParams.set(k, v));
  const headers = { ...(only || { ...authHeaders, "x-mes-subsystem": sub, ...extra }), Accept: "application/json" };
  if (body) {
    headers["Content-Type"] = "application/json";
  }
  requestTimes.push(Date.now());
  if (requestTimes.length > 300) {
    requestTimes.shift();
  }
  const ctl = new AbortController();
  const tm = setTimeout(() => ctl.abort(), wait);
  let r;
  let t;
  try {
    r = await nativeFetch(u, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      credentials: "include",
      signal: ctl.signal,
    });
    t = await r.text();
  } catch {
    throw new MeshError("нет связи с МЭШ", 0);
  } finally {
    clearTimeout(tm);
  }
  if (r.status === 401) {
    throw new MeshError(SESSION_END_TEXT, 401);
  }
  if (!r.ok) {
    let why = "";
    try {
      const d = JSON.parse(t);
      why =
        d.message ||
        d.error_description ||
        d.description ||
        d.error ||
        d.detail ||
        (d.errors && JSON.stringify(d.errors)) ||
        "";
    } catch {}
    why = String(typeof why === "string" ? why : JSON.stringify(why)).slice(0, 200);
    if (method !== "GET") {
      lastFailure = {
        method,
        url: redactUrl(u.href),
        body: body ? redact(body) : null,
        status: r.status,
        response: redactText(t) || String(t).slice(0, 300),
      };
    }
    if (method === "GET" && r.status >= 502 && r.status <= 504) {
      throw new MeshError(`МЭШ сейчас не отвечает (ошибка ${r.status}), это сбой на его стороне`, r.status);
    }
    throw new MeshError(`МЭШ ответил ошибкой ${r.status}${why ? ": " + why : ""}`, r.status);
  }
  try {
    return t ? JSON.parse(t) : null;
  } catch {
    throw new MeshError("непонятный ответ МЭШ", r.status);
  }
}

/** МЭШ отдаёт списки в разном виде, приводим к массиву. */
const asList = d => (Array.isArray(d) ? d : (d && (d.items || d.data || d.profiles)) || []);

/** Номер учебного года в МЭШ. */
const academicYearId = () => {
  if (authHeaders.aid) {
    return authHeaders.aid;
  }
  const d = new Date();
  return String(d.getFullYear() - (d.getMonth() >= 7 ? 0 : 1) - 2012);
};

/** Уроки из расписания учителя или группы за период. */
const loadSchedule = q =>
  api("GET", PLAN_API + "/schedule_items", {
    q: { academic_year_id: academicYearId(), with_group_class_subject_info: true, page: 1, per_page: 1000, ...q },
  }).then(asList);

/** Что ответил МЭШ об уроках, которые вели вместо учителя: { planned, given } или { failed }. Для отчёта. */
let givenLessonsNote = null;

/**
 * Уроки учителя за период, и те, что вели вместо него. Обычный ответ МЭШ — только проведённые самим; уроки, отданные
 * на замену, есть в исходном расписании (original=true, так его просит и страница МЭШ). Учителем там записан тот, чей
 * урок, поэтому берём только свои с пометкой replaced и ставим им givenAway. Кто вёл — см. journal/lesson-facts.js.
 * Исходное расписание не пришло за 4 секунды (за долгий срок — за 10) — отдаём что есть: свои уроки ждать не должны.
 */
async function loadMyLessons(q) {
  const own = { teacher_id: authHeaders["profile-id"], ...q };
  const isOneDay = q.from === q.to;
  const note = x => isOneDay && (givenLessonsNote = x); // сообщение о дне не должно зависеть от чужого запроса
  const planned = Promise.race([
    loadSchedule({ ...own, original: true }).catch(() => null),
    new Promise(done => setTimeout(() => done(null), isOneDay ? 4000 : 10000)),
  ]);
  const mine = await loadSchedule(own);
  const all = await planned;
  if (!all) {
    note({ failed: true });
    return mine;
  }
  const known = new Set(mine.map(i => String(i.id)));
  const me = String(authHeaders["profile-id"]);
  const given = all.filter(
    i =>
      i.id &&
      !known.has(String(i.id)) &&
      !i.cancelled &&
      !i.transferred_to_date &&
      i.replaced &&
      String(i.teacher_id) === me,
  );
  note({ planned: all.length, given: given.length });
  return mine.concat(given.map(i => ({ ...i, givenAway: true })));
}

/** День урока «ГГГГ-ММ-ДД». */
const dayOfItem = i =>
  Array.isArray(i.date)
    ? `${i.date[0]}-${pad2(i.date[1])}-${pad2(i.date[2])}`
    : String(i.iso_date_time || i.date || "").slice(0, 10);

// ===== src/page/journal/clubs.js =====
/**
 * Внеурочка: занятия, которые в расписании МЭШ стоят с меткой «вн». Они лежат в отдельном разделе МЭШ, у них свои
 * номера групп и свой журнал, поэтому в state.lessons их нет: всё, что работает с уроками (отметки, ДЗ, «Дела»,
 * минимумы, переход по звонку), их не касается. Журнал занятия — в club-journal.js, экран — в panel/club-screen.js.
 */

/** Чем кончились запросы внеурочки, для отчёта. */
const clubNotes = {};

/** Раздел МЭШ, от имени которого внеурочка ответила. До этого пробуем известные по очереди. */
let clubSection = null;

/**
 * Запрос к разделу внеурочки. Подпись раздела (x-mes-subsystem) берём ту же, что у самого МЭШ. Если страница к нему
 * ещё не обращалась, пробуем известные, но только чтением: запись уходит, когда подходящая уже найдена.
 */
async function clubApi(method, path, o = {}) {
  const own = clubHeaders["x-mes-subsystem"];
  const known = own || clubSection || settings.get().clubSection;
  const all = [known, authHeaders["x-mes-subsystem"], "teacherweb", "journalw"].filter(Boolean);
  const options = method === "GET" ? [...new Set(all)] : all.slice(0, 1);
  for (const [k, sub] of options.entries()) {
    try {
      const answer = await api(method, CLUBS_API + path, {
        ...o,
        sub,
        extra: { ...clubHeaders, "x-mes-subsystem": sub },
      });
      if (clubSection !== sub) {
        clubSection = sub;
        settings.set({ ...settings.get(), clubSection: sub });
      }
      clubNotes.section = { sub, learned: !!own };
      return answer;
    } catch (e) {
      clubNotes.refusal = { path, sub, learned: sub === own, err: e.message };
      if (sessionEnded || k === options.length - 1 || !(e.status >= 400 && e.status < 404)) {
        throw e;
      }
    }
  }
}

/** Узнали у страницы МЭШ, как обращаться к внеурочке: если она не загрузилась, пробуем снова. */
function retryClubs() {
  if (state.clubs || !state.day || state.loading) {
    return;
  }
  const { day } = state;
  loadClubs(day, day).then(clubs => {
    if (clubs && state.day === day && !state.loading) {
      state.clubs = clubs;
      if (state.message && state.message.clubs) {
        state.message = null;
      }
      render();
    }
  });
}

const CLUBS_PAGE = 50; // столько занятий на страницу просит сам МЭШ

/** Занятия учителя за период или null, если МЭШ не ответил за 4 секунды: уроки ждать не должны. */
function loadClubs(from, to) {
  const read = async () => {
    const items = [];
    for (let page = 1; page < 10; page++) {
      const part = asList(
        await clubApi("GET", "/ec_schedule_items", {
          // тот же запрос делает страница расписания МЭШ
          q: {
            academic_year_id: academicYearId(),
            teacher_id: authHeaders["profile-id"],
            begin_date: from,
            end_date: to,
            page,
            per_page: CLUBS_PAGE,
            original: true,
          },
        }),
      );
      items.push(...part);
      if (part.length < CLUBS_PAGE) {
        break;
      }
    }
    const me = String(authHeaders["profile-id"]);
    return items
      .filter(i => i.id && i.date >= from && i.date <= to && !i.cancelled && String(i.teacher_id || me) === me)
      .map(i => ({
        id: i.id,
        day: i.date,
        groupId: i.ec_group_id,
        activityId: i.ec_activity_id,
        classUnitIds: i.class_unit_ids || [],
        group: String(i.ec_group_name || "").trim(),
        name: i.ec_course_name || String(i.ec_group_name || "Внеурочка").trim(),
        begin: String(i.begin_time || "").slice(0, 5),
        end: String(i.end_time || "").slice(0, 5),
        topic: i.ec_course_calendar_lesson_name || "",
        room: i.room_number || i.room_name || "",
        homework: (i.homeworks_to_give || []).length > 0,
      }))
      .sort((a, b) => a.day.localeCompare(b.day) || a.begin.localeCompare(b.begin));
  };
  return Promise.race([read().catch(() => null), new Promise(done => setTimeout(() => done(null), 4000))]);
}

let lessonSlots = { of: null, byTime: new Map() }; // время начала → номер урока, по расписанию вокруг открытого дня

/**
 * Номер урока, на который приходится внеурочка. МЭШ его не присылает, поэтому считаем по звонкам: у обычных уроков
 * известны и время, и номер. Между известными считаем равными шагами, после последнего — следующий по порядку.
 * Не сходится — номера нет, гадать не будем.
 */
function clubNumber(c) {
  if (lessonSlots.of !== mySchedule) {
    lessonSlots = { of: mySchedule, byTime: slotsOf(mySchedule || {}) };
  }
  return lessonSlots.byTime.get(c.begin) || null;
}

function slotsOf({ d = [], clubs }) {
  const votes = new Map(); // у надомных бывают свои звонки: верим большинству
  lessonsFromSchedule(d)
    .filter(l => l.num && l.begin)
    .forEach(l => {
      const nums = votes.get(l.begin) || votes.set(l.begin, new Map()).get(l.begin);
      nums.set(l.num, (nums.get(l.num) || 0) + 1);
    });
  const known = new Map([...votes].map(([time, nums]) => [time, [...nums].sort((a, b) => b[1] - a[1])[0][0]]));
  const times = [...new Set((clubs || []).map(c => c.begin))].filter(t => t && !known.has(t)).sort();
  for (const time of times) {
    const at = core.mins(time);
    const all = [...known].map(([t, num]) => ({ at: core.mins(t), num })).sort((a, b) => a.at - b.at);
    const before = all.filter(x => x.at < at).pop();
    const after = all.find(x => x.at > at);
    if (!before) {
      continue;
    }
    if (after && after.num > before.num) {
      const step = (after.at - before.at) / (after.num - before.num);
      const steps = Math.round((at - before.at) / step);
      if (steps > 0 && before.num + steps < after.num && Math.abs(before.at + steps * step - at) <= 10) {
        known.set(time, before.num + steps);
      }
    } else if (!after && at - before.at >= 45 && at - before.at <= 75) {
      known.set(time, before.num + 1);
    }
  }
  return known;
}

/** «7 · 7-И», как у урока; номер не узнали — только класс. */
const clubTitle = c => [clubNumber(c), (core.classOf(c.group) || "").toUpperCase()].filter(Boolean).join(" · ");

const clubTag = () => el("em", { className: "vn", title: "Внеурочная деятельность" }, "вн");

/** Строка занятия в списке дня. */
function clubRow(c) {
  const now = state.day === today() && core.mins(c.begin) <= minuteNow() && minuteNow() < core.mins(c.end);
  const homework = c.homework || !!clubHomeworkOn(c, c.day);
  const note = [c.topic, homework && "ДЗ задано"].filter(Boolean).join(" · ");
  return el(
    "div",
    { className: "dc club" + (now ? " now" : "") },
    el(
      "button",
      {
        className: "dr",
        title: [c.group, `${c.begin}–${c.end}`, c.room].filter(Boolean).join(", ") + ". Открыть занятие",
        onclick: () => openClub(c),
      },
      el("b", {}, clubTitle(c)),
      el("span", { className: "s" }, c.begin),
      clubTag(),
      el("span", { className: "s one" }, c.name),
      now && el("em", { className: "live" }, "идёт"),
      icon("open", 16),
    ),
    note && el("div", { className: "row lh hwr" }, el("span", { className: "s one", title: note }, note)),
  );
}

/** Внеурочка ли это: в МЭШ её группы называются «Группа Программирование 7И». */
const isClubName = name => /^группа\s/i.test(name || "");

/** В МЭШ открыт журнал внеурочки: показываем её занятие этого дня или последнее прошедшее. */
async function showMeshClub(name) {
  const find = list => (list || []).filter(c => tidy(c.group) === name).pop();
  const here = find(state.clubs);
  if (here) {
    return openClub(here, true);
  }
  const last = find(await loadClubs(shiftDay(today(), -60), today()));
  if (!last || meshClass !== name || state.loading || state.busy) {
    return;
  }
  return openClubOn(last.day, last.id);
}

// ===== src/page/journal/club-journal.js =====
/**
 * Журнал внеурочки: ученики, «Н» и ДЗ. Запросы взяты из записи настоящего МЭШ, кроме двух, которых в ней не было:
 * имена учеников и снятие «Н». Поэтому имена сверяем с номерами из группы, а снятие, как и всё, проверяем по журналу.
 */

/** Группа внеурочки → { pupils, unnamed } | { loading } | { err }. unnamed — сколько учеников МЭШ не назвал. */
const clubRosters = {};

/** Занятие → ученик → { id, reason, all }; null — прочитать не удалось. */
const clubAbsences = {};

/** Группа внеурочки → { items: [{ id, from, to, text }], dates } | { loading } | { err }. */
const clubHomework = {};

/** Все страницы списка. */
async function loadAllPages(path, q, perPage) {
  const items = [];
  for (let page = 1; page < 30; page++) {
    const part = asList(await clubApi("GET", path, { q: { ...q, page, per_page: perPage } }));
    items.push(...part);
    if (part.length < perPage) {
      break;
    }
  }
  return items;
}

async function loadClubRoster(c) {
  const groups = asList(await clubApi("GET", "/ec_groups", { q: { teacher_ids: authHeaders["profile-id"] } }));
  const group = groups.find(x => String(x.id) === String(c.groupId));
  const ids = group ? (group.student_ids || []).map(Number) : [];
  if (!ids.length) {
    throw new MeshError("МЭШ не отдал список группы", 200);
  }
  const names = new Map();
  const note = list => list.forEach(s => s.name && s.name !== "?" && names.set(Number(s.id), s.name));
  const missing = () => ids.filter(id => !names.has(id));
  Object.values(rosters).forEach(note); // кого уже знаем по своим урокам
  const ask = async (key, value) => {
    if (!missing().length || !value) {
      return;
    }
    try {
      const q = { academic_year_id: academicYearId(), [key]: value, per_page: 300, page: 1 };
      const list = asList(await api("GET", CORE_API + "/student_profiles", { q }));
      note(list.map(p => ({ id: p.id, name: p.short_name || p.user_name })));
      clubNotes[key] = { got: list.length, missing: missing().length };
    } catch (e) {
      clubNotes[key] = { err: e.message };
    }
  };
  await ask("class_unit_ids", c.classUnitIds.join(","));
  await ask("ids", missing().join(","));
  const pupils = ids
    .filter(id => names.has(id))
    .map(id => ({ id, name: names.get(id) }))
    .sort((a, b) => a.name.localeCompare(b.name, "ru"));
  if (!pupils.length) {
    throw new MeshError("МЭШ не назвал учеников группы", 200);
  }
  return { ids, pupils, unnamed: missing().length };
}

async function loadClubAbsences(c) {
  try {
    const all = await loadAllPages("/ec_attendances", { ec_group_ids: c.groupId }, 300);
    const by = {};
    for (const a of all) {
      if (String(a.ec_schedule_item_id) !== String(c.id) || a.deleted_at || a.deleted_by) {
        continue;
      }
      const one = { id: a.id, reason: a.absence_reason_id };
      const known = by[a.student_profile_id];
      const list = known ? [...known.all, one] : [one];
      by[a.student_profile_id] = { ...(list.find(isExcusedAbsence) || one), all: list };
    }
    return (clubAbsences[c.id] = by);
  } catch (e) {
    clubNotes.absences = { err: e.message };
    return (clubAbsences[c.id] = null);
  }
}

async function loadClubHomework(c) {
  const [homework, ahead] = await Promise.all([
    loadAllPages("/ec_homeworks", { with_entries: true, ec_group_id: c.groupId }, 50),
    loadClubs(c.day, shiftDay(c.day, 45)),
  ]);
  const items = homework
    .filter(w => !w.deleted_at)
    .map(w => ({
      id: w.id,
      from: core.isoDate(w.date_assigned_on),
      to: core.isoDate(w.date_prepared_for),
      text: (w.homework_entries || [])
        .filter(e => !e.deleted_at)
        .map(e => String(e.description || "").trim())
        .filter(Boolean)
        .join("; "),
    }));
  const days = (ahead || []).filter(x => String(x.groupId) === String(c.groupId)).map(x => x.day);
  return { items, dates: [...new Set([c.day, ...days])].sort().slice(0, 6) };
}

/** Прочитать всё, что нужно экрану занятия. */
async function loadClubJournal(c) {
  const part = async (store, key, load) => {
    if (!store[key] || store[key].err) {
      store[key] = { loading: true };
    }
    try {
      store[key] = await load(c);
    } catch (e) {
      store[key] = { err: e.message };
      clubNotes[load.name] = { err: e.message };
    }
    render();
  };
  await Promise.all([
    part(clubRosters, c.groupId, loadClubRoster),
    part(clubHomework, c.groupId, loadClubHomework),
    loadClubAbsences(c).then(() => render()),
  ]);
}

/** Поставить или снять «Н» на внеурочке. */
function toggleClubAbsence(c, s) {
  lastTouchAt = Date.now();
  const key = `${c.id}|${s.id}|Н`;
  if (state.busy || pendingClicks.has(key) || Date.now() - (clickDoneAt[key] || 0) < 700) {
    return;
  }
  pendingClicks.add(key);
  state.message = null;
  render();
  writeQueues[s.id] = (writeQueues[s.id] || Promise.resolve()).then(async () => {
    try {
      const before = await loadClubAbsences(c);
      if (!before) {
        throw new MeshError("не смогла прочитать, кто отсутствует");
      }
      const was = before[s.id];
      if (isExcusedAbsence(was)) {
        state.message = { warn: 1, t: `${s.name}: уважительная причина. Если нужно, убери её в самом МЭШ.` };
        return;
      }
      let refusal = null;
      try {
        if (was) {
          for (const { id } of was.all) {
            await clubApi("DELETE", `/ec_attendances/${id}`);
          }
        } else {
          await clubApi("POST", "/ec_attendances", {
            body: { absence_reason_id: REASON_BY_TEACHER, ec_schedule_item_id: c.id, student_profile_id: s.id },
          });
        }
      } catch (e) {
        refusal = e;
      }
      const now = await readBack(
        was ? "Н внеурочки снята" : "Н внеурочки поставлена",
        () => loadClubAbsences(c),
        x => !!x[s.id] === !was,
        refusal,
      );
      if (!now) {
        throw new MeshError("не смогла проверить, посмотри в журнале");
      }
      if (!!now[s.id] === !!was) {
        throw new MeshError(refusal ? refusal.message : was ? "в журнале она ещё стоит" : "в журнале не появилась");
      }
      state.message = { t: `✓ ${s.name} — ${was ? "Н убрана" : "Н"}`, reload: 1 };
    } catch (e) {
      state.message = { bad: 1, diag: 1, t: `✕ ${s.name}, Н: ${e.message}.` };
    } finally {
      pendingClicks.delete(key);
      clickDoneAt[key] = Date.now();
      render();
    }
  });
}

/** Задать ДЗ группе внеурочки на занятие дня to. Один запрос без повторов, потом проверка по журналу. */
async function assignClubHomework(c, text, to) {
  if (state.busy) {
    return;
  }
  state.busy = true;
  state.message = null;
  render();
  const onDay = info => info.items.find(x => x.to === to);
  const send = async () => {
    const fresh = await loadClubHomework(c);
    clubHomework[c.groupId] = fresh;
    if (onDay(fresh)) {
      throw new MeshError("на это занятие ДЗ уже стоит, второе не отправляла");
    }
    const { ids } = clubRosters[c.groupId];
    let refusal = null;
    try {
      const now = new Date();
      await clubApi("POST", "/ec_homeworks", {
        body: {
          ec_group_id: c.groupId,
          created_at: `${toRuDate(today())} ${pad2(now.getHours())}:${pad2(now.getMinutes())}`,
          date_assigned_on: toRuDate(today()),
          date_prepared_for: toRuDate(to),
          teacher_id: +authHeaders["profile-id"],
          homework_entries: [{ datePreparedFor: toRuDate(to), description: text, student_ids: ids }],
          mark_required: true,
          ec_activity_id: c.activityId,
        },
      });
    } catch (e) {
      refusal = e;
    }
    const isThere = info => info.items.some(x => x.to === to && x.text === text);
    const after = await readBack("ДЗ внеурочки", () => loadClubHomework(c).catch(() => null), isThere, refusal);
    if (after) {
      clubHomework[c.groupId] = after;
    }
    if (!after || !isThere(after)) {
      throw new MeshError(
        (refusal ? refusal.message : "в МЭШ его не вижу") + ". Прежде чем повторять, посмотри в журнале",
      );
    }
  };
  try {
    await (navigator.locks ? navigator.locks.request("meshHelperHw", send) : send());
    state.clubText = "";
    state.clubHomeworkOpen = false;
    state.message = { t: `✓ ДЗ задано на ${dayShort(to)}`, reload: 1 };
  } catch (e) {
    state.message = { bad: 1, diag: 1, t: `ДЗ не задано: ${e.message}.` };
  }
  state.busy = false;
  render();
}

/** Убрать ДЗ внеурочки. Первое нажатие переспрашивает, как у обычного ДЗ. */
async function removeClubHomework(c, homework) {
  if (state.busy) {
    return;
  }
  if (homeworkToConfirm !== homework.id) {
    homeworkToConfirm = homework.id;
    return render();
  }
  homeworkToConfirm = null;
  state.busy = true;
  state.message = null;
  render();
  let refusal = null;
  try {
    await clubApi("DELETE", `/ec_homeworks/${homework.id}`);
  } catch (e) {
    refusal = e;
  }
  const isGone = info => !info.items.some(x => x.id === homework.id);
  const after = await readBack("ДЗ внеурочки убрано", () => loadClubHomework(c).catch(() => null), isGone, refusal);
  if (after) {
    clubHomework[c.groupId] = after;
  }
  const done = !!after && isGone(after);
  if (done) {
    c.homework = false;
    state.clubText = homework.text === NO_HOMEWORK_TEXT ? "" : homework.text; // можно исправить и задать заново
  }
  state.busy = false;
  state.message = done
    ? { t: "✓ ДЗ убрано из МЭШ", reload: 1 }
    : { bad: 1, diag: 1, t: `ДЗ не убралось${refusal ? ": " + refusal.message : ""}. Убери его в самом МЭШ.` };
  render();
}

// ===== src/page/journal/lesson-format.js =====
/**
 * Как проходит урок: метки «дист» и «электр», как в расписании МЭШ. Считываем у него самого, поле lesson_type.
 * Обычный урок — NORMAL, дистанционный — REMOTE, электронный — ELECTRONIC. Незнакомый код узнаём со страницы:
 * находим в расписании карточку с такой меткой и смотрим, какой код у этого урока в ответе МЭШ.
 */

const FORMAT_TITLES = { дист: "Дистанционный урок", электр: "Урок с электронным обучением" };
const KNOWN_FORMATS = { REMOTE: "дист", ELECTRONIC: "электр" };

/** Все встреченные коды и карточки, которые не удалось понять. Для отчёта. */
const lessonTypesSeen = new Set();
const unreadFormats = [];

/** Метка урока или null, если он обычный или код ещё не узнали. */
function lessonFormat(item) {
  const type = String(item.lesson_type || "");
  lessonTypesSeen.add(type);
  return KNOWN_FORMATS[type] || (settings.get().lessonFormats || {})[type] || null;
}

const formatTag = l => l.format && el("em", { className: "vn", title: FORMAT_TITLES[l.format] }, l.format);

/** Карточки расписания МЭШ с метками: [{ tag, text }]. */
function taggedCards() {
  const found = document.evaluate(
    "//*[contains(' Дист дист Электр электр ', concat(' ', normalize-space(text()), ' ')) and string-length(normalize-space(text())) > 3]",
    document.body,
    null,
    XPathResult.ORDERED_NODE_SNAPSHOT_TYPE,
    null,
  );
  return Array.from({ length: Math.min(found.snapshotLength, 60) }, (_, k) => {
    const label = found.snapshotItem(k);
    let card = label;
    // карточка — ближайший блок, где есть время урока
    while (card && card !== document.body && !/\d\d:\d\d/.test(card.textContent)) {
      card = card.parentElement;
    }
    return {
      tag: tidy(label.textContent).toLowerCase(),
      text: card === document.body || !card ? "" : tidy(card.textContent),
    };
  }).filter(x => x.text && FORMAT_TITLES[x.tag]);
}

let formatsReadAt = 0;

/** Открыто расписание МЭШ: сверяем метки на карточках с кодами в ответе и запоминаем новые. */
function learnLessonFormats() {
  const items = [...((mySchedule && mySchedule.d) || []), ...state.lessons.map(l => l.raw)];
  if (!items.length || Date.now() - formatsReadAt < 5000 || !isSchedulePage()) {
    return;
  }
  formatsReadAt = Date.now();
  const startOf = i => (Array.isArray(i.time) ? `${pad2(i.time[0])}:${pad2(i.time[1])}` : "");
  for (const { tag, text } of taggedCards()) {
    const same = items.filter(
      i => i.group_name && startOf(i) && text.includes(tidy(i.group_name)) && text.includes(startOf(i)),
    );
    if (!same.length || same.some(i => lessonFormat(i) === tag)) {
      continue;
    }
    const codes = [...new Set(same.map(i => String(i.lesson_type || "")).filter(type => type && type !== "NORMAL"))];
    if (codes.length === 1 && !KNOWN_FORMATS[codes[0]]) {
      const o = settings.get();
      o.lessonFormats = { ...o.lessonFormats, [codes[0]]: tag };
      settings.set(o);
      state.lessons.forEach(l => (l.format = lessonFormat(l.raw)));
      render();
    } else if (!unreadFormats.some(x => x.tag === tag)) {
      // метка есть, а кода нет: покажем в отчёте, где искать; длинные списки не нужны
      const item = Object.fromEntries(Object.entries(same[0]).filter(([key]) => !/didactic|scripts/.test(key)));
      unreadFormats.push({ tag, item: redact(item) });
    }
  }
}

// ===== src/page/journal/lessons.js =====
/**
 * Уроки дня, списки классов, переход между днями и уроками.
 */

// Замена — только там, где её отметил сам МЭШ (оранжевое «замена» в расписании). По названию группы не гадаем:
// «Вакансия 2» — свой класс, который в МЭШ просто не переименовали.
// teacher_id — кто ведёт на самом деле, replaced_teacher_id — кого заменяют
function isSubstitution(i) {
  const me = String(authHeaders["profile-id"]);
  return (
    !i.givenAway &&
    !!i.replaced &&
    String(i.replaced_teacher_id || "") !== me &&
    (!i.teacher_id || String(i.teacher_id) === me)
  );
}

// Наоборот: твой урок, который ведёт или вёл другой
const isGivenAway = i =>
  !!i.givenAway || !!(i.teacher_id && String(i.teacher_id) !== String(authHeaders["profile-id"]));

/** Пометка у урока: замена или кто ведёт его вместо учителя. Фамилию МЭШ отдаёт отдельно, до неё — «ведёт другой». */
const lessonTag = l => {
  if (!l.given) {
    return l.sub ? "замена" : "";
  }
  const { who } = lessonFactsOf(l);
  return who ? `за меня: ${who}` : "ведёт другой";
};

/** Списки учеников: группа → [{ id, personId, name }]. */
const rosters = {};

let profileKeys = null; // какие поля МЭШ отдаёт об ученике, для диагностики

/** Ученики группы по алфавиту. */
async function loadRoster(g) {
  const d = asList(
    await api("GET", CORE_API + "/student_profiles", {
      q: {
        academic_year_id: academicYearId(),
        group_ids: g,
        with_groups: true,
        with_deleted: false,
        per_page: 150,
        page: 1,
      },
    }),
  );
  profileKeys = d[0] ? Object.keys(d[0]) : profileKeys;
  return d
    .map(p => ({
      id: p.id,
      personId: p.person_id || p.student_person_id || (p.person && p.person.id) || null,
      groupId: g,
      name: p.short_name || p.full_name || p.user_name || "?",
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "ru"));
}

let otherRosters = Promise.resolve(); // списки остальных классов дня, догружаются после открытия

/** Списки всех классов дня. Команда ищет фамилию по всему дню, по неполным спискам она выбрала бы не того. */
async function allRostersReady() {
  await otherRosters;
  for (const g of new Set(state.lessons.map(l => l.groupId))) {
    state.students[g] = state.students[g] || (rosters[g] = rosters[g] || (await loadRoster(g)));
  }
}

/** Уроки дня из ответа расписания, по порядку. */
const lessonsFromSchedule = items =>
  items
    .map(i => {
      let begin = i.begin_time;
      const dur = i.duration || 45;
      if (!begin && Array.isArray(i.time)) {
        begin = pad2(i.time[0]) + ":" + pad2(i.time[1]);
      }
      if (!begin && i.iso_date_time) {
        begin = i.iso_date_time.slice(11, 16);
      }
      begin = String(begin || "").slice(0, 5);
      const e = core.mins(begin) + dur;
      return {
        id: i.id,
        groupId: i.group_id,
        group: i.group_name || "?",
        subjectId: i.subject_id,
        subject: i.subject_name || "",
        begin,
        end: String(i.end_time || "").slice(0, 5) || pad2(Math.floor(e / 60)) + ":" + pad2(e % 60),
        theme: themeFromScheduleItem(i),
        num: +i.study_ordinal || null,
        sub: isSubstitution(i),
        given: isGivenAway(i),
        format: lessonFormat(i),
        raw: i,
      };
    })
    .filter(l => l.id && l.groupId)
    .sort((a, b) => a.begin.localeCompare(b.begin) || (a.sub || a.given) - (b.sub || b.given)); // в одно время свой урок первым

let dayLoadId = 0; // номер последней загрузки дня: ответы отменённой не нужны

/** «Не ждать»: остаёмся на прежнем дне. Ответы, которые ещё придут, отбросим. */
function cancelDayLoad() {
  dayLoadId++;
  state.loading = state.softSwitch = state.slowLoad = false;
  state.wantedLessonId = state.wantedGroupId = state.wantedClubId = null;
  state.chosenDate = state.day === today() ? null : state.day;
  state.message = { t: "Осталась на прежнем дне" };
  render();
}

/** Загрузить уроки дня, списки классов и отметки выбранного урока. */
async function loadDay(force) {
  if (!isLoggedIn() || state.loading) {
    return;
  }
  const my = ++dayLoadId;
  state.loading = true;
  state.slowLoad = false;
  setTimeout(() => {
    if (my === dayLoadId && state.loading) {
      state.slowLoad = true;
      renderFoot();
    }
  }, 5000);
  render();
  try {
    const day = viewedDay();
    // урок уже известен: его отметки просим сразу, не дожидаясь расписания
    const wanted = state.wantedLessonId;
    const early = wanted ? loadMarks(wanted).catch(() => null) : null;
    const clubsLoading = loadClubs(day, day);
    const raw = await loadMyLessons({
      from: day,
      to: day,
      with_lesson_info: true,
      with_course_calendar_info: true,
    });
    if (my !== dayLoadId) {
      return;
    }
    noteLoadTime("schedule");
    const lessons = lessonsFromSchedule(raw);
    const students = {};
    const n = day < today() ? 1440 : day > today() ? -1 : minuteNow();
    const keep =
      lessons.find(l => l.id === (state.wantedLessonId || state.selectedLessonId)) ||
      (state.wantedGroupId && lessons.find(l => l.groupId === state.wantedGroupId));
    const own = lessons.filter(l => !l.given); // урок, который ведёт другой, сам не открываем
    const cur =
      keep ||
      own.find(l => core.mins(l.begin) <= n && n <= core.mins(l.end)) ||
      own.find(l => core.mins(l.begin) > n) ||
      own[own.length - 1] ||
      lessons[lessons.length - 1];
    // Ждём только список открытого класса, остальные догрузятся сами: один медленный класс не держит весь день
    const roster = async g => {
      if (!rosters[g] || force) {
        rosters[g] = await loadRoster(g);
      }
      students[g] = rosters[g];
    };
    if (cur) {
      await roster(cur.groupId);
    }
    if (my !== dayLoadId) {
      return;
    }
    noteLoadTime("rosters");
    const others = [...new Set(lessons.map(l => l.groupId))].filter(g => !students[g]);
    otherRosters = Promise.all(others.map(g => roster(g).catch(() => {})));
    const clubs = await clubsLoading;
    if (my !== dayLoadId) {
      return;
    }
    if (!lessons.length && clubs && clubs.length && state.tab === "les") {
      state.tab = "day"; // открыть нечего, а список дня не пустой
    }
    Object.assign(state, {
      day,
      lessons,
      clubs,
      clubId: state.wantedClubId || state.clubId,
      students,
      marks: {},
      selectedLessonId: cur ? cur.id : null,
      plan: null,
      daySummary: null,
    });
    state.lessonSlot = currentLessonBegin();
    const known = cur && cur.id === wanted ? await early : null;
    if (known && absences[wanted] && my === dayLoadId) {
      state.marks[wanted] = known;
    } else if (cur && my === dayLoadId) {
      await loadMarks(cur.id);
    }
    if (my !== dayLoadId) {
      return;
    }
    if (state.message && state.message.load) {
      state.message = null;
    }
    if (!lessons.length && givenLessonsNote && givenLessonsNote.failed) {
      // «уроков нет» было бы неправдой: исходного расписания мы не видели
      state.message = {
        warn: 1,
        t: "Не узнала у МЭШ, вели ли в этот день уроки за тебя. Попробуй открыть его ещё раз.",
      };
    } else if (!lessons.length && !clubs) {
      state.message = { warn: 1, clubs: 1, t: "Внеурочка этого дня не загрузилась. Попробуй открыть его ещё раз." };
    }
  } catch (e) {
    if (my !== dayLoadId) {
      return;
    }
    state.message = { bad: 1, load: 1, t: "Не загрузила уроки: " + e.message };
  }
  state.loading = state.slowLoad = false;
  state.lessonSetup = null;
  render();
  if (openedClub() && !clubRosters[openedClub().groupId]) {
    // страница перезагрузилась, пока была открыта внеурочка: остаёмся на ней
    state.clubTarget = openedClub().day;
    loadClubJournal(openedClub());
  }
  setupSelectedLesson();
  loadMarkCount(lessonById(state.selectedLessonId));
  if (state.tab === "day") {
    loadDaySummary();
  }
  noteLoadTime("day");
  if (!state.restored) {
    state.restored = true;
    chooseLessonsView();
  }
  ensureMyClasses(); // не ждём очередной проверки
  setTimeout(prefetchHomework, 1200);
}

/** Урок открытого дня по id. */
const lessonById = id => state.lessons.find(l => l.id === id);

/** Ученики урока. */
const studentsOfLesson = lid => state.students[(lessonById(lid) || {}).groupId] || [];

/** Открыт день, который ещё не наступил. */
const isFutureDay = () => state.day > today();

/**
 * Открыть день; id — урок, который нужно выбрать; fromMesh — идём следом за МЭШ, журнал там не переключаем;
 * otherClass — название другого класса, к которому идём: прежний на время загрузки прячем.
 */
function openDay(day, id, fromMesh, otherClass) {
  if (state.loading || state.busy || pendingClicks.size || !/^20[2-9]\d-/.test(day || "")) {
    return;
  }
  catchUpNeeded = false;
  state.carriedClass = null;
  state.chosenDate = day === today() ? null : day;
  planVersion++;
  state.plan = null;
  state.hint = null;
  state.message = null;
  state.calendarMonth = null;
  state.homeworkOpen = {};
  if (!state.wantedClubId) {
    state.clubId = null;
  }
  const was = state.day && state.day !== day ? state.day : null;
  const cur = lessonById(state.selectedLessonId);
  state.wantedLessonId = id || null;
  state.wantedGroupId = cur ? cur.groupId : null;
  if (cur && cur.group === otherClass) {
    otherClass = null; // класс тот же, меняется только день
  }
  state.goingTo = otherClass || null;
  state.softSwitch = (state.lessons.length > 0 || (state.clubs || []).length > 0) && !otherClass;
  if (!state.softSwitch) {
    state.lessonSetup = null;
    state.day = null;
    state.selectedLessonId = null;
  }
  const loaded = loadDay();
  const my = dayLoadId;
  return loaded.then(() => {
    if (my !== dayLoadId) {
      return; // не дождались и ушли
    }
    state.softSwitch = false;
    state.goingTo = null;
    state.wantedLessonId = state.wantedGroupId = null;
    if (state.day !== day && was) {
      state.chosenDate = was === today() ? null : was;
      render();
      return;
    }
    render();
    return state.tab === "day" || fromMesh ? null : openJournal(lessonById(state.selectedLessonId));
  });
} // в «Дне» листаем дни, журнал МЭШ не трогаем

// Стрелки перескакивают дни без уроков
async function stepDay(dir) {
  state.calendarMonth = null;
  if (state.loading || state.busy || pendingClicks.size) {
    return;
  }
  const base = viewedDay();
  const near = knownDayAfter(base, dir);
  if (near) {
    return openDay(near);
  }
  const a = shiftDay(base, dir);
  const b = shiftDay(base, dir * 21);
  state.loading = state.softSwitch = true;
  render();
  let to = null;
  let err = null;
  try {
    const range = { from: dir > 0 ? a : b, to: dir > 0 ? b : a };
    const [lessons, clubs] = await Promise.all([loadMyLessons(range), loadClubs(range.from, range.to)]);
    const ds = [...lessons.map(dayOfItem), ...(clubs || []).map(c => c.day)]
      .filter(d => (dir > 0 ? d > base : d && d < base))
      .sort();
    to = dir > 0 ? ds[0] : ds[ds.length - 1];
  } catch (e) {
    err = e;
  }
  state.loading = state.softSwitch = false;
  if (to) {
    return openDay(to);
  }
  state.message = err
    ? { bad: 1, t: err.message }
    : { t: `В ближайшие три недели ${dir > 0 ? "после" : "до"} этого дня уроков нет. Выбери дату в календаре.` };
  render();
}

/** Выбрать урок и догрузить его отметки. */
async function selectLesson(id) {
  lastTouchAt = Date.now();
  catchUpNeeded = false;
  state.carriedClass = null;
  state.lessonSlot = currentLessonBegin();
  if (id !== state.selectedLessonId && state.postponeMode) {
    state.message = { t: "Другой урок: «Отложить» выключено, отметки снова идут в МЭШ." };
  }
  state.postponeMode = state.pointMode = state.formPickerOpen = false;
  state.closingPoint = null;
  state.homeworkOpen = {};
  state.selectedLessonId = id;
  planVersion++;
  state.plan = null;
  render();
  const g = lessonById(id).groupId;
  if (!state.marks[id] || !state.students[g]) {
    try {
      const students = state.students;
      await Promise.all([
        state.marks[id] || loadMarks(id),
        students[g] || (async () => (students[g] = rosters[g] = rosters[g] || (await loadRoster(g))))(),
      ]);
    } catch (e) {
      state.message = { bad: 1, t: e.message };
    }
  }
  if (state.commandText.trim()) {
    previewCommand(false);
  } else {
    render();
  }
  setupSelectedLesson();
  loadMarkCount(lessonById(id));
}

// ===== src/page/journal/lesson-facts.js =====
/**
 * Каким урок был на самом деле: что на нём задали, а если вели вместо учителя, то и кто. Нужно прошедшим дням:
 * homeworkOf отвечает на другой вопрос, что задано классу сейчас. Всё лежит в записи самого урока (запрос по ids):
 * teacher_id и teacher_name — кто провёл, homeworks_to_give — что задали именно на нём.
 */

/** «Иванова Ольга Петровна» → «Иванова О. П.»; «Иванова О.П.» → «Иванова О. П.». */
function nameWithInitials(name) {
  const [last, ...rest] = String(name || "")
    .trim()
    .split(/[\s.]+/)
    .filter(Boolean);
  return [last, ...rest.slice(0, 2).map(x => x[0].toUpperCase() + ".")].filter(Boolean).join("\u00a0");
}

/** Урок → { loading } | { who, homework: [{ text, to, files }], none } | { err }. */
const lessonFacts = {};

async function loadLessonFacts(l) {
  lessonFacts[l.id] = { loading: true };
  const info = { at: Date.now() };
  try {
    const items = await loadSchedule({ ids: l.id, with_lesson_info: true, with_course_calendar_info: true });
    const item = items.find(i => String(i.id) === String(l.id));
    if (!item) {
      throw new MeshError("МЭШ не отдал этот урок", 200);
    }
    const other = String(item.teacher_id || "") !== String(authHeaders["profile-id"]);
    info.who = other ? nameWithInitials(item.teacher_name) : "";
    const ids = (item.homeworks_to_give || []).map(x => x.id);
    info.homework = (await Promise.all(ids.map(readHomework))).filter(Boolean);
    if (!info.homework.length) {
      const day = dayOfItem(item);
      const year = +day.slice(0, 4) - (+day.slice(5, 7) < 8 ? 1 : 0);
      const absences = await api("GET", CORE_API + "/homework_absences", {
        sub: "teacherweb",
        q: {
          group_id: l.groupId,
          begin_date: `01.09.${year}`,
          end_date: toRuDate(shiftDay(day, 60)),
          page: 1,
          per_page: 100,
        },
      });
      info.none = asList(absences).some(x => !x.deleted_at && core.isoDate(x.date_assigned_on) === day);
    }
    lessonFacts[l.id] = info;
  } catch (e) {
    lessonFacts[l.id] = { err: e.message, at: Date.now() };
  }
  render();
}

/** Что известно об уроке; если ничего, запускает загрузку. */
function lessonFactsOf(l) {
  if (!lessonFacts[l.id]) {
    setTimeout(() => lessonFacts[l.id] || loadLessonFacts(l), 0);
  }
  return lessonFacts[l.id] || { loading: true };
}

/** Строка под прошедшим уроком: «Иванова · ДЗ: § 5». Менять нечего: задним числом МЭШ ДЗ не принимает. */
function lessonFactsRow(l) {
  const info = lessonFactsOf(l);
  const given = (info.homework || []).map(x => `ДЗ: ${x.text || "без текста"}${x.files ? ` 📎${x.files}` : ""}`);
  const text = info.loading
    ? l.given
      ? "Смотрю, кто вёл…"
      : "Смотрю, что задали…"
    : info.err
      ? l.given
        ? "Не узнала, кто вёл и что задали"
        : "Не узнала, что задали"
      : [info.who, ...(given.length ? given : [info.none ? "Без ДЗ" : "ДЗ не задано"])].filter(Boolean).join(" · ");
  const until = (info.homework || []).map(x => x.to).filter(Boolean)[0];
  return el(
    "div",
    { className: "row lh hwr" },
    el("span", { className: "s one", title: text + (until ? ` (на ${dayShort(until)})` : "") }, text),
  );
}

// ===== src/page/journal/marks-and-absences.js =====
/**
 * Чтение отметок и «Н» урока. Урок, который прочитан не полностью, показывать как пустой нельзя: см. isLessonLoaded.
 */

let requestCounter = 0;

const latestMarksRequest = {};
const latestAbsencesRequest = {};

// Список можно нажимать, только когда прочитаны и отметки, и Н: иначе пустое место выглядит как «все на уроке»
const isLessonLoaded = id => !!(state.marks[id] && absences[id]);
const readingNow = new Map();

/** Отметки урока: state.marks[id][ученик] = [{ id, v, form }]. */
async function loadMarks(lid, only) {
  readingNow.set(lid, (readingNow.get(lid) || 0) + 1);
  try {
    return await loadMarksOnce(lid, only);
  } finally {
    readingNow.set(lid, readingNow.get(lid) - 1);
  }
}

/** Прочитать урок заново после сбоя. */
async function reloadLesson(id) {
  state.message = null;
  const p = loadMarks(id).catch(e => {
    state.message = { bad: 1, t: e.message };
  });
  render();
  await p;
  state.lessonSetup = null;
  render();
  setupSelectedLesson();
  loadMarkCount(lessonById(id));
}

async function loadMarksOnce(lid, only) {
  const by = {};
  const my = ++requestCounter;
  const raw = asList(
    await api("GET", CORE_API + "/marks", { q: { schedule_lesson_id: lid, with_non_numeric_entries: true } }),
  );
  const fresh = my > (latestMarksRequest[lid] || 0);
  if (fresh) {
    latestMarksRequest[lid] = my;
    seenMarksByLesson[lid] = raw;
  }
  for (const m of raw) {
    if (m.deleted_by != null || !m.student_profile_id) {
      continue;
    }
    if (m.schedule_lesson_id && String(m.schedule_lesson_id) !== String(lid)) {
      continue; // отметка с другого урока
    }
    rememberTheme(lid, themeIdIn(m));
    (by[m.student_profile_id] = by[m.student_profile_id] || []).push({
      id: m.id,
      v: String(m.name ?? "?"),
      form: m.control_form_id,
      until: pointUntil(m), // у точки — срок, у обычной отметки null
      comment: String(m.comment || "").trim(),
    });
  }
  if (!only) {
    await loadAbsences(lid);
  }
  if (fresh && my === latestMarksRequest[lid]) {
    state.marksLoadedAt[lid] = Date.now();
    state.marks[lid] = by;
    const setup = state.lessonSetup;
    if (setup && setup.lid === lid && !setup.form) {
      setup.form = formOfLesson(lessonById(lid), setup.forms); // отметки пришли позже видов работ
    }
  }
  return by;
}

/** Последние проверки, где журнал показал запись не сразу или не показал совсем. Для диагностики, без имён. */
const slowChecks = [];

/**
 * Перечитать журнал после записи. МЭШ, бывает, отвечает «готово», а в журнале изменение видно через секунду-другую.
 * Поэтому, если его ещё нет, читаем снова; саму запись не повторяем. При ясном отказе (refusal) ждать нечего.
 */
async function readBack(what, read, isDone, refusal) {
  const startedAt = Date.now();
  const pauses = refusal && refusal.status >= 400 && refusal.status < 500 ? [] : [700, 1500, 3000];
  let now = await read();
  let reads = 1;
  while (now && !isDone(now) && reads <= pauses.length) {
    await sleep(pauses[reads - 1]);
    now = await read();
    reads++;
  }
  const done = !!now && isDone(now);
  if (reads > 1 || !done) {
    slowChecks.push({ what, reads, done, ms: Date.now() - startedAt, refusal: refusal ? refusal.status : null });
    slowChecks.splice(0, slowChecks.length - 8);
  }
  return now;
}

// Отсутствия: урок → ученик → {id, reason, all}. all — все записи: у ученика на уроке их бывает две.
// null — прочитать не удалось.
const absences = {};

async function loadAbsences(lid) {
  const my = ++requestCounter;
  try {
    const m = {};
    for (const a of asList(await api("GET", CORE_API + "/attendances", { q: { schedule_lesson_ids: lid } }))) {
      if (a.student_profile_id && a.deleted_by == null) {
        const one = { id: a.id, reason: a.absence_reason_id };
        const known = m[a.student_profile_id];
        const all = known ? [...known.all, one] : [one];
        // среди записей есть уважительная — показываем её: снять её просто так нельзя
        m[a.student_profile_id] = { ...(all.find(isExcusedAbsence) || one), all };
      }
    }
    if (my > (latestAbsencesRequest[lid] || 0)) {
      latestAbsencesRequest[lid] = my;
      absences[lid] = m;
    }
    return m;
  } catch (e) {
    absences[lid] = null;
    if (e.status === 401) {
      throw e;
    }
    return null;
  }
}

// Код 2 отправляет сам МЭШ, когда «Н» ставит учитель (проверено по записи). Код 1 — уважительная, её ставит не учитель: не трогаем.
const REASON_BY_TEACHER = 2;
const isExcusedAbsence = a => !!a && a.reason !== REASON_BY_TEACHER;

/** Снять все записи Н ученика на уроке. Каждая удаляется одним запросом. */
async function removeAbsence(absence) {
  for (const { id } of absence.all || [absence]) {
    await api("DELETE", `${CORE_API}/attendances/${id}`);
  }
}

const EXCUSED_WARNING =
  "Уважительная причина. Убрать можно, но вернуть уважительную учитель уже не сможет, только поставить обычную Н.";

// ===== src/page/journal/work-forms.js =====
/**
 * Виды работ (control_forms) и подготовка урока к выставлению: вид, шкала, тема.
 */

/** Ступень обучения, от неё зависят виды работ. */
const gradeLevel = l => {
  const c = +l.raw.class_level || +(core.classOf(l.group) || "0").split("-")[0];
  return c >= 10 ? 3 : c >= 5 ? 2 : c >= 1 ? 1 : null;
};

/** Название вида работы по id. */
const workFormName = (l, id) =>
  ((state.forms[workFormsKey(l)] || []).find(f => f.id === id) || {}).name || "другой вид работы";

/** «ЦДЗ», «ВП»: сокращение из самого МЭШ, а если его нет — по первым буквам. Совпало с другим столбцом — полное название. */
function shortFormName(f, shown) {
  const short = x => {
    const words = x.name.split(/[\s/]+/).filter(w => w.length > 2);
    return (
      String(x.short || "").trim() ||
      (words.length > 1 ? words.map(w => w[0].toUpperCase()).join("") : x.name.length > 6 ? x.name.slice(0, 4) : x.name)
    );
  };
  return shown.some(x => x.id !== f.id && short(x) === short(f)) ? f.name : short(f);
}

const workFormsKey = l => l.subjectId + "/" + gradeLevel(l);

// Какие формы и шкалы реально стоят в журнале этой группы: форма → {gs, n, today}
function usedWorkForms(l) {
  const m = {};
  const once = new Set();
  const add = o => {
    if (
      !o.control_form_id ||
      !o.grade_system_id ||
      !o.student_profile_id ||
      o.deleted_by != null ||
      String(o.group_id) !== String(l.groupId) ||
      once.has(o.id)
    ) {
      return;
    }
    once.add(o.id);
    const e = (m[o.control_form_id] = m[o.control_form_id] || { gs: o.grade_system_id, n: 0, today: 0 });
    e.n++;
    if (o.schedule_lesson_id === l.id) {
      e.today++;
    }
  };
  seenResponses.forEach(x => walkObjects(x.d, add));
  Object.values(seenMarksByLesson).flat().forEach(add);
  return m;
}

/** Шкала пятибалльная. */
const isFivePointScale = x => {
  const g = x.grade_system || {};
  const t = g.type || g.grade_system_type || x.grade_system_type;
  return !t || t === "five";
};

/** Виды работ для предмета и ступени. */
async function loadWorkForms(l) {
  const k = workFormsKey(l);
  const lv = gradeLevel(l);
  if (!state.forms[k] || !state.forms[k].length) {
    const site = seenWorkForms
      .filter(x => x.subject === String(l.subjectId) && (!x.level || x.level === String(lv)))
      .pop();
    let raw = site ? site.d : [];
    let src = "site";
    if (!raw.length) {
      const base = {
        academic_year_id: academicYearId(),
        subject_id: l.subjectId,
        with_grade_system: true,
        with_deleted: false,
        page: 1,
        per_page: 1000,
      };
      raw = asList(
        await api("GET", CORE_API + "/control_forms", { q: lv ? { ...base, education_level_id: lv } : base }),
      );
      src = "level";
      if (!raw.length && lv) {
        raw = asList(await api("GET", CORE_API + "/control_forms", { q: base }));
        src = "any";
      }
    }
    const ids = new Set();
    raw = raw.filter(x => x.id && x.grade_system_id && !x.deleted_at);
    if (raw.some(isFivePointScale)) {
      raw = raw.filter(isFivePointScale);
    }
    state.forms[k] = raw
      .filter(x => !ids.has(x.id) && ids.add(x.id))
      .map(x => ({ id: x.id, name: x.name || "?", short: x.short_name || "", gs: x.grade_system_id, src }));
  }
  const u = usedWorkForms(l);
  const names = new Map();
  // Одинаковые названия: оставляем тот вариант, который уже стоит в журнале
  for (const f of state.forms[k]) {
    const o = names.get(f.name);
    if (!o || (u[f.id] && !u[o.id])) {
      names.set(f.name, f);
    }
  }
  return [...names.values()].map(f => (u[f.id] ? { ...f, gs: u[f.id].gs, today: u[f.id].today, n: u[f.id].n } : f));
}

const chosenForms = {}; // урок → вид работы, который учитель выбрал сам

/** За что отметки на этом уроке: где их больше всего. Отметок нет — выбранное учителем или "" (спросим, сами не угадываем). */
function formOfLesson(l, forms) {
  const count = {};
  Object.values(state.marks[l.id] || {})
    .flat()
    .filter(m => /^[2-5]$/.test(m.v) && forms.some(f => f.id === m.form))
    .forEach(m => {
      count[m.form] = (count[m.form] || 0) + 1;
    });
  const ids = Object.keys(count).sort((a, b) => count[b] - count[a]);
  const kept = (settings.get().photoColumns || {})[l.id]; // столбец с фото: там могла остаться неотправленная работа
  if (kept && forms.some(f => f.id === kept)) {
    return kept;
  }
  const mine = chosenForms[l.id];
  return mine && (!ids.length || count[mine]) ? mine : +ids[0] || "";
}

/** Что предложить, когда отметок ещё нет: последний выбранный вид, потом частые в этом классе. С загрузкой фото не предлагаем. */
function suggestedForms(l, forms) {
  const used = usedWorkForms(l);
  const last = (settings.get().forms || {})[l.subjectId];
  const usual = ["практическая работа", "учебное задание", "устный ответ"];
  const weight = f =>
    f.id === last
      ? 1e6
      : used[f.id]
        ? 1000 + used[f.id].n
        : Math.max(0, ...usual.map((w, k) => (core.norm(f.name).includes(w) ? 3 - k : 0)));
  return forms
    .filter(f => !photoWarning(f) && weight(f))
    .sort((a, b) => weight(b) - weight(a))
    .slice(0, 2);
}

// Тема и форма контроля для урока
async function prepareLesson(l) {
  if (!l.theme) {
    l.theme = findExactTheme(l);
  }
  if (!l.theme && !l.raw2) {
    const i = await loadGroupScheduleItem(l).catch(e => {
      if (e.status === 401) {
        throw e;
      }
      return null;
    });
    if (i) {
      l.raw2 = i;
      l.theme = themeFromScheduleItem(i);
    }
  }
  const forms = await loadWorkForms(l);
  return { theme: l.theme || "", choices: l.theme ? [] : themeChoices(l), forms, form: formOfLesson(l, forms) };
}

/** Подготовить выбранный урок: state.lessonSetup. */
async function setupSelectedLesson() {
  // настройки над списком
  const l = lessonById(state.selectedLessonId);
  if (!l || (state.lessonSetup && state.lessonSetup.lid === l.id && state.lessonSetup.theme)) {
    return;
  }
  try {
    const x = await prepareLesson(l);
    if (state.selectedLessonId === l.id) {
      const keep = state.lessonSetup && state.lessonSetup.lid === l.id ? state.lessonSetup.form : null;
      state.lessonSetup = { lid: l.id, ...x };
      if (keep) {
        state.lessonSetup.form = keep;
      }
    }
  } catch (e) {
    state.message = { bad: 1, t: e.message };
  }
  render();
}

/** Предупреждение, если к виду работы нужно фото. */
const photoWarning = f =>
  !f
    ? null
    : core.needsPhoto(f.name)
      ? isRegistryKnown()
        ? `📷 «${f.name}»: к этой работе нужны фото. Добавь их в столбце «${f.name}»: фотоаппарат у фамилии.`
        : `📷 «${f.name}»: по этой форме нужно загрузить фото работ. Загрузи их в «Реестре фото работ» МЭШ или выбери другую форму.`
      : core.isControl(f.name)
        ? "📷 Контрольная: работы загружаются отдельно, как обычно. Программа этого не делает."
        : null;

// Столбцы урока: виды работ, по которым уже есть отметки, плюс выбранный
function setWorkForm(L, q, id) {
  q.form = chosenForms[L.id] = id;
  lastTouchAt = Date.now();
  const o = settings.get();
  (o.forms = o.forms || {})[L.subjectId] = id;
  const form = q.forms.find(f => f.id === id);
  const columns = Object.entries(o.photoColumns || {}).filter(([lid]) => lid !== String(L.id));
  form && core.needsPhoto(form.name) && columns.push([L.id, id]);
  o.photoColumns = Object.fromEntries(columns.slice(-20));
  settings.set(o);
  render();
  placeWantedMark(L);
}

// ===== src/page/journal/quick-buttons.js =====
/**
 * Кнопки 5 4 3 2 Н в списке учеников: нажала — поставилось, нажала ещё раз — убралось.
 */

const pendingClicks = new Set();
const clickDoneAt = {};

/** Очередь на каждого ученика: его запросы идут строго по одному. */
const writeQueues = {};

/** Дождаться всех отправок. */
const allWritesDone = () => Promise.all(Object.values(writeQueues));

// МЭШ хранит НВ и См как отметки другого вида: коды видны в его ответах
const WORD_MARK_TYPES = { НВ: 4, См: 3 };

/** Чем запрос для НВ и См отличается от обычного. Если видели, как их ставит сам МЭШ, повторяем его. */
function wordMark(m) {
  if (!WORD_MARK_TYPES[m.v]) {
    return {};
  }
  const seen = (settings.get().wordMarks || {})[m.v];
  return seen
    ? { ...seen, grade_origins: seen.grade_origins.map(o => ({ ...o, grade_system_id: m.gs })) }
    : { mark_type_id: WORD_MARK_TYPES[m.v] };
}

/** Тело запроса для отметки. */
const markBody = m => ({
  comment: m.comment || "",
  is_exam: false,
  is_criterion: false,
  is_point: !!m.until,
  point_date: m.until ? toRuDate(m.until) : "",
  schedule_lesson_id: m.lid,
  student_profile_id: m.sid,
  teacher_id: +authHeaders["profile-id"],
  control_form_id: m.form,
  weight: m.weight || 1,
  theme_frame_integration_id: +m.theme,
  course_lesson_topic_id: null,
  grade_origins: [{ grade_origin: String(m.v), grade_system_id: m.gs }],
  grade_system_type: false,
  mark_type_id: m.until ? 2 : 1,
  ...wordMark(m),
});

/**
 * Нажатие на 5 4 3 2 Н. sure — учитель подтвердил снятие уважительной причины.
 * again — ещё одна такая же, даже если уже стоит (удержание кнопки).
 */
/** Нажали отметку, а вид работы не выбран: запоминаем её и подсвечиваем «За что?». Повторное нажатие — передумали. */
function askWorkForm(l, st, g) {
  const was = wantedMark(l);
  state.wantedMark = was && was.sid === st.id && was.g === g ? null : { lid: l.id, sid: st.id, g, at: Date.now() };
  state.message = null;
  render();
}

/** Отметка, которая ждёт вида работы на этом уроке. Через две минуты забываем: иначе она встала бы неожиданно. */
function wantedMark(l) {
  const w = state.wantedMark;
  return w && w.lid === l.id && Date.now() - w.at < 120000 ? w : null;
}

/** Вид работы выбран — ставим отложенное нажатие. */
function placeWantedMark(l) {
  const w = wantedMark(l);
  state.wantedMark = null;
  const pupil = w && studentsOfLesson(l.id).find(s => s.id === w.sid);
  const photos = pupil && registryPart(l);
  if (photos && photos.isStrict) {
    state.message = { warn: 1, t: "К этой работе нужны фото. Сначала добавь их: фотоаппарат у фамилии." };
    return render();
  }
  pupil && toggleMark(pupil, w.g);
}

function toggleMark(st, g, sure, again) {
  if (!again && state.postponeMode && g !== "Н") {
    return postponeMark(lessonById(state.selectedLessonId), st, g);
  }
  lastTouchAt = Date.now();
  const l = lessonById(state.selectedLessonId);
  const until = g === "Н" ? null : state.pointMode && !again ? pointDayOf(l.groupId) : null;
  const key = `${l.id}|${st.id}|${g}`;
  if (!isLessonLoaded(l.id)) {
    return render();
  }
  if (state.busy || pendingClicks.has(key) || Date.now() - (clickDoneAt[key] || 0) < 700) {
    return;
  } // двойной щелчок не считается
  if (state.day !== viewedDay()) {
    state.message = { bad: 1, t: "Наступил новый день, загружаю уроки заново." };
    return loadDay();
  }
  const say = (t, bad, diag) => {
    state.message = { t, bad, diag, reload: !bad };
  };
  const both = state.absenceForAllLessons;
  const adding = again || !!until;
  const set = state.lessonSetup && state.lessonSetup.lid === l.id ? { ...state.lessonSetup } : null;
  if (g !== "Н" && set && set.forms.length && !set.form) {
    return askWorkForm(l, st, g);
  }
  const reason = REASON_BY_TEACHER;
  if (g === "Н" && !sure && isExcusedAbsence((absences[l.id] || {})[st.id])) {
    state.message = {
      warn: 1,
      t: `${st.name}. ${EXCUSED_WARNING}`,
      ask: { t: "Убрать уважительную", go: () => toggleMark(st, g, true) },
    };
    return render();
  }
  pendingClicks.add(key);
  state.message = null;
  render();
  writeQueues[st.id] = (writeQueues[st.id] || Promise.resolve())
    .then(async () => {
      try {
        if (g === "Н") {
          const m = await loadAbsences(l.id);
          if (!m) {
            throw new MeshError("не смогла прочитать отметки об отсутствии");
          }
          if (isExcusedAbsence(m[st.id]) && !sure) {
            return say(`${st.name}: у него уважительная причина. Нажми ещё раз, если всё равно нужно убрать.`, 1);
          }
          const off = !!m[st.id];
          const lids = [
            l.id,
            ...(both ? state.lessons.filter(x => x.groupId === l.groupId && x.id !== l.id).map(x => x.id) : []),
          ];
          const made = [];
          const gone = [];
          const fail = [];
          for (const id of lids) {
            const was = (id === l.id ? m : (await loadAbsences(id)) || {})[st.id];
            if (!!was !== off || (isExcusedAbsence(was) && id !== l.id)) {
              continue;
            }
            let err = null;
            try {
              if (off) {
                await removeAbsence(was);
              } else {
                await api("POST", CORE_API + "/attendances", {
                  body: {
                    absence_reason_id: reason,
                    schedule_lesson_id: id,
                    student_profile_id: st.id,
                    teacher_id: +authHeaders["profile-id"],
                  },
                });
              }
            } catch (e) {
              err = e;
            }
            const now = await readBack(
              off ? "Н снята" : "Н поставлена",
              () => loadAbsences(id),
              x => !!x[st.id] !== off,
              err,
            );
            if (!now) {
              throw new MeshError("не смогла проверить, посмотри в журнале");
            }
            if (!!now[st.id] === off) {
              fail.push(err ? err.message : off ? "МЭШ принял, но в журнале она ещё стоит" : "в журнале не появилась");
            } else if (off) {
              if (!isExcusedAbsence(was)) {
                gone.push({ lid: id, sid: st.id, reason: was.reason });
              }
            } else {
              made.push({ id: now[st.id].id, lid: id });
            }
          }
          if (made.length || gone.length) {
            state.undoStack.push({
              lid: l.id,
              ids: [],
              abs: made,
              back: gone,
              t: `${st.name} — ${off ? "убрана " : ""}Н`,
            });
          }
          if (fail.length) {
            const part = lids.length > 1 && made.length + gone.length ? " На другом уроке получилось." : "";
            say(`✕ ${st.name}, Н: ${fail[0]}.${part}`, 1, 1);
            state.message.reload = !!part; // таблица МЭШ всё равно изменилась
            return;
          }
          say(`✓ ${st.name} — ${off ? (isExcusedAbsence(m[st.id]) ? "уважительная Н убрана" : "Н убрана") : "Н"}`);
        } else {
          const x = set || { lid: l.id, ...(await prepareLesson(l)) };
          const f = x.forms.find(q => q.id === x.form);
          if (!f) {
            return say("Сначала выбери вид работы над списком.", 1);
          }
          const mine = (await loadMarks(l.id, true))[st.id] || [];
          const ids = new Set(mine.map(m => m.id));
          const same = adding
            ? []
            : mine.filter(m => m.v === String(g) && m.form === f.id && !m.until).sort((a, c) => c.id - a.id);
          let err = null;
          if (same.length) {
            const raw = (seenMarksByLesson[l.id] || []).find(m => m.id === same[0].id);
            if (!raw) {
              return say(`${st.name}: журнал как раз обновился, нажми ещё раз.`, 1);
            }
            if (
              raw.is_exam ||
              raw.is_point ||
              raw.is_criterion ||
              raw.has_attachments ||
              (raw.mark_type_id && raw.mark_type_id !== 1)
            ) {
              return say(
                `${st.name}, ${g}: это особая отметка (с файлом, точкой или за экзамен). Убери её в самом МЭШ.`,
                1,
              );
            }
            try {
              await api("DELETE", `${CORE_API}/marks/${raw.id}`);
            } catch (e) {
              err = e;
            }
            const stands = by => (by[st.id] || []).some(m => m.id === raw.id);
            if (
              stands(
                await readBack(
                  "отметка снята",
                  () => loadMarks(l.id, true),
                  by => !stands(by),
                  err,
                ),
              )
            ) {
              return say(`✕ ${st.name}: ${g} не убралась` + (err ? ` (${err.message})` : ""), 1, 1);
            }
            state.undoStack.push({
              lid: l.id,
              ids: [],
              marks:
                themeIdIn(raw) && raw.control_form_id && raw.grade_system_id
                  ? [
                      {
                        lid: l.id,
                        sid: st.id,
                        v: g,
                        form: raw.control_form_id,
                        gs: raw.grade_system_id,
                        theme: themeIdIn(raw),
                        weight: raw.weight,
                        comment: raw.comment,
                      },
                    ]
                  : [],
              t: `${st.name} — убрана ${g}`,
            });
            say(`✓ ${st.name} — ${g} убрана (${f.name})`);
          } else {
            if (!x.theme) {
              return say(
                x.choices.length
                  ? "Сначала выбери тему урока над списком."
                  : `Не нашла тему этого урока. Обнови страницу, а если не поможет, ${REPORT.send}.`,
                1,
                !x.choices.length,
              );
            }
            const comment = commentForNewMark(l, st.id);
            try {
              await api("POST", CORE_API + "/marks", {
                body: markBody({ lid: l.id, sid: st.id, v: g, form: f.id, gs: f.gs, theme: x.theme, until, comment }),
              });
            } catch (e) {
              err = e;
            }
            const find = by =>
              (by[st.id] || []).find(m => !ids.has(m.id) && m.v === String(g) && (m.until || null) === until);
            const got = find(await readBack("отметка", () => loadMarks(l.id, true), find, err));
            if (!got) {
              return say(`✕ ${st.name}, ${g}: ${err ? err.message : "в журнале не появилась"}`, 1, 1);
            }
            comment && (state.comment = null);
            // такая же ждала своей очереди: дождалась
            const later = until || again ? [] : postponedLike(l, st, g, f.name).slice(0, 1);
            updatePostponed(a => a.filter(x => !later.some(y => y.id === x.id)));
            state.undoStack.push({ lid: l.id, ids: [got.id], later, t: `${st.name} — ${until ? "точка " : ""}${g}` });
            say(
              `✓ ${st.name} — ${until ? `точка ${g} до ${shortDay(until)}` : g} (${later.length ? "была отложена" : f.name})` +
                (comment ? ", с комментарием" : "") +
                (photoWarning(f) ? "\n📷 Не забудь загрузить фото работ." : ""),
            );
          }
        }
      } catch (e) {
        say(`${st.name}, ${g}: ${e.message}`, 1, 1);
      }
    })
    .finally(() => {
      pendingClicks.delete(key);
      clickDoneAt[key] = Date.now();
      if (g !== "Н") {
        recountSoon();
      }
      render();
    });
}

// ===== src/page/journal/mark-comments.js =====
/**
 * Комментарий к отметке, любой: поле под учеником в списке урока.
 *
 * Новая отметка уходит в МЭШ сразу с комментарием. У стоящей меняем текст, как сам МЭШ: PUT /marks/{id}, та же запись
 * с новым комментарием (вид запроса — из кода страницы учителя, 29.12.2026). Не принял — ставим такую же отметку
 * с новым текстом и, только когда она появилась в журнале, убираем прежнюю: этот способ проверен на настоящем МЭШ.
 *
 * state.comment: { lid, sid, markId, text } — открытое поле; text === null — его ещё не трогали.
 */

const commentOpenFor = (L, sid) =>
  state.comment && state.comment.lid === L.id && state.comment.sid === sid ? state.comment : null;

/** Стоящие отметки ученика на уроке, кроме точек: сначала из открытого столбца. */
function marksForComment(L, sid) {
  const setup = state.lessonSetup && state.lessonSetup.lid === L.id ? state.lessonSetup : {};
  return ((state.marks[L.id] || {})[sid] || [])
    .filter(m => !m.until)
    .sort((a, b) => (b.form === setup.form) - (a.form === setup.form) || b.id - a.id);
}

/** Открыть или закрыть поле под учеником. */
function toggleComment(L, sid) {
  state.comment = commentOpenFor(L, sid) ? null : { lid: L.id, sid, markId: null, text: null };
  lastTouchAt = Date.now();
  render();
}

/** Комментарий, написанный до отметки: уйдёт вместе с ней. */
function commentForNewMark(L, sid) {
  const open = commentOpenFor(L, sid);
  return open && !marksForComment(L, sid).length ? (open.text || "").trim() : "";
}

/**
 * Поменять комментарий у той же отметки. mark — то, из чего markBody собирает запись, id — её номер в МЭШ.
 * true — текст в журнале новый, false — МЭШ правку не принял и отметка прежняя. Непонятно, что вышло, — ошибка.
 */
async function rewriteComment(id, mark, text) {
  let refusal = null;
  await api("PUT", `${CORE_API}/marks/${id}`, { body: { ...markBody({ ...mark, comment: text }), id } }).catch(
    e => (refusal = e),
  );
  const own = by => (by[mark.sid] || []).find(x => x.id === id);
  const isDone = by => !!own(by) && (own(by).comment || "") === text;
  const now = await readBack("правка комментария", () => loadMarks(mark.lid, true), isDone, refusal);
  if (!own(now) || own(now).v !== String(mark.v)) {
    throw new MeshError("отметка в журнале изменилась, проверь её в МЭШ");
  }
  if (isDone(now)) {
    return true;
  }
  if (refusal && !(refusal.status >= 400 && refusal.status < 500)) {
    throw refusal; // нет связи или сбой: вторую отметку вслепую не ставим
  }
  return false;
}

/** Сохранить комментарий у стоящей отметки m. */
async function saveComment(L, pupil, m, text) {
  const raw = (seenMarksByLesson[L.id] || []).find(x => x.id === m.id);
  const isPlain =
    raw && !raw.is_exam && !raw.is_criterion && !raw.has_attachments && (/^[2-5]$/.test(m.v) || WORD_MARK_TYPES[m.v]);
  if (!isPlain || !themeIdIn(raw) || !raw.control_form_id || !raw.grade_system_id) {
    state.message = { bad: 1, t: `${pupil.name}, ${m.v}: это особая отметка. Напиши комментарий к ней в самом МЭШ.` };
    return render();
  }
  if (state.busy || pendingClicks.size) {
    return;
  }
  const body = {
    lid: L.id,
    sid: pupil.id,
    v: m.v,
    form: raw.control_form_id,
    gs: raw.grade_system_id,
    theme: themeIdIn(raw),
    weight: raw.weight,
  };
  const has = id => by => (by[pupil.id] || []).some(x => x.id === id);
  state.busy = true;
  state.message = null;
  render();
  try {
    await allWritesDone();
    const before = await loadMarks(L.id, true);
    if (!has(m.id)(before)) {
      throw new MeshError("этой отметки в журнале уже нет");
    }
    if (await rewriteComment(m.id, body, text)) {
      state.undoStack.push({
        lid: L.id,
        ids: [],
        rewritten: { id: m.id, mark: body, comment: m.comment || "" },
        t: `${pupil.name}, комментарий к ${m.v}`,
      });
      state.comment = null;
      state.message = { t: `✓ ${pupil.name} — комментарий к ${m.v} ${text ? "сохранён" : "убран"}`, reload: true };
      state.busy = false;
      return render();
    }
    const known = new Set((before[pupil.id] || []).map(x => x.id));
    const isNew = x => !known.has(x.id) && x.v === m.v && x.form === m.form;
    let refusal = null;
    await api("POST", CORE_API + "/marks", { body: markBody({ ...body, comment: text }) }).catch(e => (refusal = e));
    const after = await readBack(
      "комментарий",
      () => loadMarks(L.id, true),
      by => (by[pupil.id] || []).some(isNew),
      refusal,
    );
    const made = (after[pupil.id] || []).find(isNew);
    if (!made) {
      throw refusal || new MeshError("в журнале он не появился");
    }
    const drop = id => api("DELETE", `${CORE_API}/marks/${id}`).catch(() => {});
    if (made.comment !== text) {
      await drop(made.id);
      await loadMarks(L.id, true);
      throw new MeshError("МЭШ не сохранил текст. Отметка осталась прежней");
    }
    await drop(m.id);
    const left = await readBack(
      "прежняя отметка снята",
      () => loadMarks(L.id, true),
      by => !has(m.id)(by),
    );
    if (has(m.id)(left)) {
      await drop(made.id);
      await loadMarks(L.id, true);
      throw new MeshError("МЭШ не дал заменить отметку. Она осталась прежней");
    }
    state.undoStack.push({
      lid: L.id,
      ids: [made.id],
      marks: [{ ...body, comment: m.comment }],
      t: `${pupil.name}, комментарий к ${m.v}`,
    });
    state.comment = null;
    state.message = { t: `✓ ${pupil.name} — комментарий к ${m.v} ${text ? "сохранён" : "убран"}`, reload: true };
  } catch (e) {
    state.message = { bad: 1, diag: 1, t: `${pupil.name}, комментарий: ${e.message}` };
  }
  state.busy = false;
  render();
}

/** Поле под строкой ученика. */
function commentRow(L, pupil) {
  const open = commentOpenFor(L, pupil.id);
  if (!open) {
    return null;
  }
  const list = marksForComment(L, pupil.id);
  const m = list.find(x => x.id === open.markId) || list[0];
  const nameOf = x => `${x.v} за «${workFormName(L, x.form)}»`;
  const save = () => m && saveComment(L, pupil, m, (state.comment.text ?? m.comment).trim());
  return el(
    "div",
    { className: "under notebox" },
    list.length > 1
      ? selectBox(
          list.map(x => [String(x.id), "Комментарий к " + nameOf(x)]),
          String(m.id),
          id => {
            state.comment = { ...open, markId: +id, text: null };
            render();
          },
          "К какой отметке комментарий",
        )
      : el("div", { className: "s" }, m ? "Комментарий к " + nameOf(m) : "Напиши комментарий и поставь отметку"),
    el(
      "div",
      { className: "row", style: "flex-wrap:nowrap" },
      el("input", {
        type: "text",
        className: "spare keepf",
        "aria-label": `Комментарий: ${pupil.name}`,
        placeholder: "Например: пересдать до пятницы",
        value: open.text ?? (m ? m.comment : ""),
        disabled: state.busy,
        oninput: e => {
          lastTouchAt = Date.now();
          state.comment.text = e.target.value;
        },
        onkeydown: e => {
          if (e.key === "Enter" && !e.isComposing) {
            e.target.blur();
            save();
          } else if (e.key === "Escape") {
            e.target.blur();
            toggleComment(L, pupil.id);
          }
        },
      }),
      m && el("button", { disabled: state.busy, onclick: save }, "Сохранить"),
    ),
  );
}

// ===== src/page/journal/points.js =====
/**
 * Точки: предполагаемая отметка со сроком. Ученик сдал — ставим настоящую, не сдал — МЭШ в этот день сам делает её обычной.
 *
 * Пока срок не прошёл, точка не идёт ни в минимум, ни в средний балл. Закрываем её двумя проверенными запросами:
 * сначала ставим настоящую отметку, потом убираем точку. Если второе не выйдет, отметка ученика не потеряется.
 *
 * Точка здесь: { id, sid, name, gid, group, lid, v, until, form, gs, theme, weight, comment }.
 */

/** До какого дня точка ждёт, или null, если это обычная отметка (в том числе бывшая точка). */
function pointUntil(raw) {
  const until = raw.is_point ? core.isoDate(raw.point_date) : null;
  return until && until >= today() ? until : null;
}

/** «29.12». */
const shortDay = day => day.split("-").reverse().slice(0, 2).join(".");

/** Запись МЭШ → точка. */
const toPoint = (raw, l) => ({
  id: raw.id,
  sid: raw.student_profile_id,
  name: ((rosters[l.groupId] || []).find(s => s.id === raw.student_profile_id) || {}).name || "Ученик",
  gid: l.groupId,
  group: l.group,
  lid: raw.schedule_lesson_id,
  v: String(raw.name),
  until: pointUntil(raw),
  form: raw.control_form_id,
  gs: raw.grade_system_id,
  theme: themeIdIn(raw),
  weight: raw.weight,
  comment: raw.comment,
});

/** Запомнить точки группы: список виден в «Делах» и после F5. */
function rememberPoints(gid, list) {
  const o = settings.get();
  const all = (o.points = o.points || {});
  if (!list.length && !all[gid]) {
    return;
  }
  if (list.length) {
    all[gid] = list;
  } else {
    delete all[gid];
  }
  settings.set(o);
}

/** Все известные точки, ближайший срок сверху. */
const allPoints = () =>
  Object.values(settings.get().points || {})
    .flat()
    .filter(p => p.until >= today())
    .sort((a, b) => a.until.localeCompare(b.until) || a.name.localeCompare(b.name, "ru"));

/** Срок сегодня или завтра. */
const isPointDueSoon = p => p.until <= shiftDay(today(), 1);

const knownPointsOf = (l, sid) => allPoints().filter(p => p.gid === l.groupId && p.sid === sid);

/** Точки ученика во всём классе. По открытому уроку верим самому уроку: он прочитан только что. */
function pointsOf(l, sid) {
  const open = lessonById(state.selectedLessonId);
  const raw = open && open.groupId === l.groupId ? seenMarksByLesson[open.id] : null;
  if (!raw) {
    return knownPointsOf(l, sid);
  }
  const here = raw
    .filter(m => m.deleted_by == null && m.student_profile_id === sid && pointUntil(m))
    .map(m => toPoint({ ...m, schedule_lesson_id: open.id }, open));
  return [...knownPointsOf(l, sid).filter(p => p.lid !== open.id), ...here];
}

// Срок: выбранный учителем или следующий урок класса
const chosenPointDays = {};
const nextLessonDays = {}; // группа → { day: когда спрашивали, next: день или null }

/** Узнать следующий урок класса. */
async function loadNextLessonDay(gid) {
  if (nextLessonDays[gid] && nextLessonDays[gid].day === today()) {
    return;
  }
  const items = await loadSchedule({ group_ids: gid, from: shiftDay(today(), 1), to: shiftDay(today(), 45) });
  const next = items
    .filter(i => !i.cancelled && String(i.group_id) === String(gid))
    .map(dayOfItem)
    .filter(d => d > today())
    .sort()[0];
  nextLessonDays[gid] = { day: today(), next: next || null };
}

const nextLessonDay = gid => (nextLessonDays[gid] || {}).next || null;
const pointDayOf = gid => {
  const chosen = chosenPointDays[gid];
  return chosen && chosen > today() ? chosen : nextLessonDay(gid) || shiftDay(today(), 7);
};

/** Учитель выбрал срок в календаре. Возвращает false, если день не подходит. */
function choosePointDay(gid, day) {
  if (day <= today()) {
    state.message = { bad: 1, t: "Срок точки должен быть позже сегодняшнего дня." };
    render();
    return false;
  }
  chosenPointDays[gid] = day;
  return true;
}

/** Закрыть точку настоящей отметкой g; g = null — просто убрать. */
function closePoint(p, g) {
  const key = `point|${p.id}`;
  if (state.busy || pendingClicks.has(key)) {
    return;
  }
  const say = (t, bad) => {
    state.message = { t, bad, diag: bad, reload: !bad };
  };
  const openedOn = state.selectedLessonId;
  state.closingPoint = null;
  pendingClicks.add(key);
  state.message = null;
  render();
  writeQueues[p.sid] = (writeQueues[p.sid] || Promise.resolve())
    .then(async () => {
      const mine = async () => (await loadMarks(p.lid, true))[p.sid] || [];
      const before = await mine();
      if (!before.some(m => m.id === p.id && m.until)) {
        forgetPoint(p);
        return say(`${p.name}: этой точки в журнале уже нет.`, 1);
      }
      let added = null;
      if (g !== null) {
        if (!p.theme || !p.form || !p.gs) {
          return say(`${p.name}: не вижу темы этой точки, закрой её в самом МЭШ.`, 1);
        }
        let err = null;
        try {
          await api("POST", CORE_API + "/marks", { body: markBody({ ...p, v: g, until: null }) });
        } catch (e) {
          err = e;
        }
        const find = list => list.find(m => !before.some(x => x.id === m.id) && m.v === String(g) && !m.until);
        added = find(await readBack("отметка вместо точки", mine, find, err));
        if (!added) {
          return say(`✕ ${p.name}, ${g}: ${err ? err.message : "в журнале не появилась"}. Точка осталась как была.`, 1);
        }
      }
      let err = null;
      try {
        await api("DELETE", `${CORE_API}/marks/${p.id}`);
      } catch (e) {
        err = e;
      }
      const stands = list => list.some(m => m.id === p.id);
      if (stands(await readBack("точка снята", mine, list => !stands(list), err))) {
        if (added) {
          state.undoStack.push({ lid: p.lid, at: openedOn, ids: [added.id], t: `${p.name} — ${g}` });
        }
        return say(
          `${p.name}: ${added ? `${g} поставила, но точка` : "точка"} не убралась${err ? ` (${err.message})` : ""}. Убери её в самом МЭШ.`,
          1,
        );
      }
      forgetPoint(p);
      state.undoStack.push({
        lid: p.lid,
        at: openedOn,
        ids: added ? [added.id] : [],
        marks: p.theme && p.form && p.gs ? [p] : [],
        t: `${p.name} — точка ${added ? `закрыта, ${g}` : "снята"}`,
      });
      say(added ? `✓ ${p.name} — ${g}, точка закрыта` : `✓ ${p.name} — точка убрана`);
    })
    .catch(e => say(`${p.name}: ${e.message}`, 1))
    .finally(() => {
      pendingClicks.delete(key);
      const l = lessonById(state.selectedLessonId);
      if (l && l.groupId === p.gid) {
        recountSoon();
      } else {
        delete markCounts[p.gid];
      }
      render();
    });
}

const forgetPoint = p =>
  rememberPoints(
    p.gid,
    ((settings.get().points || {})[p.gid] || []).filter(x => x.id !== p.id),
  );

/** Значок «•2». Нажатие открывает в той же строке «сдал на 5 4 3 2», второе — закрывает. */
const pointBadge = p =>
  el(
    "button",
    {
      className: "cnt dot",
      "aria-label": `Точка ${p.v} до ${shortDay(p.until)}: ${p.name}`,
      "aria-expanded": String(state.closingPoint === p.id),
      title: `Точка: не сдаст до ${shortDay(p.until)}, и отметка станет обычной ${p.v}. Сдал — нажми`,
      disabled: state.busy || pendingClicks.has(`point|${p.id}`),
      onclick: () => {
        state.closingPoint = state.closingPoint === p.id ? null : p.id;
        render();
      },
    },
    "•" + p.v,
  );

/** Кнопки «сдал на 5 4 3 2» и крестик. */
const closingButtons = p => [
  [5, 4, 3, 2].map(g =>
    el(
      "button",
      { className: "dot", "aria-label": `${p.name} сдал на ${g}`, onclick: () => closePoint(p, g) },
      String(g),
    ),
  ),
  el(
    "button",
    {
      "aria-label": `Убрать точку без отметки: ${p.name}`,
      title: "Убрать точку без отметки",
      onclick: () => closePoint(p, null),
    },
    "×",
  ),
];

// ===== src/page/journal/command.js =====
/**
 * Команда текстом или голосом: разбор → предпросмотр (state.plan) → отправка → проверка по журналу.
 */

let planVersion = 0;

let previewTimer = null;

function growInput() {
  if (!ui) {
    return;
  }
  ui.inp.style.height = "auto";
  ui.inp.style.height = Math.min(110, Math.max(40, ui.inp.scrollHeight + 2)) + "px";
}

function setCommandText(t) {
  state.commandText = t;
  if (ui) {
    ui.inp.value = t;
    growInput();
  }
}

/** Учитель печатает команду. */
function onCommandInput(t, now) {
  growInput();
  lastTouchAt = Date.now();
  state.commandText = t;
  planVersion++;
  state.plan = null;
  state.hint = null;
  if (state.message && !state.message.load) {
    state.message = null;
  }
  clearTimeout(previewTimer);
  render();
  if (t.trim()) {
    previewTimer = setTimeout(() => previewCommand(false), now ? 0 : 300);
  }
}

// Разбор прямо во время набора. В журнал здесь ничего не отправляется.
async function previewCommand(strict) {
  clearTimeout(previewTimer);
  const my = ++planVersion;
  const text = state.commandText;
  if (state.busy) {
    return;
  }
  state.plan = null;
  state.hint = null;
  if (!isLoggedIn() || !state.lessons.length || state.day !== viewedDay()) {
    await loadDay();
  }
  if (my !== planVersion) {
    return;
  }
  if (!state.lessons.length) {
    if (strict) {
      state.message = state.message || {
        bad: 1,
        t: isLoggedIn()
          ? "В этот день уроков в расписании нет."
          : "Открой журнал или расписание в МЭШ, чтобы я увидела вход.",
      };
    }
    return render();
  }
  if (/(^|\s)(за|по)\s/i.test(text) && !Object.keys(state.forms).length) {
    await setupSelectedLesson();
    if (my !== planVersion) {
      return;
    }
  }
  try {
    await allRostersReady();
  } catch (e) {
    state.message = { bad: 1, t: "Не загрузились списки классов этого дня: " + e.message };
    return render();
  }
  if (my !== planVersion) {
    return;
  }
  const sv = text.match(/^\s*(запомни|запомнить|отложи|отложить|обещала|обещаю)(?=[\s:,])[\s:,]*/i);
  const save = !!sv;
  const r = core.resolve(
    core.parse(
      sv ? text.slice(sv[0].length) : text,
      Object.values(state.students).flat(),
      Object.values(state.forms)
        .flat()
        .map(f => f.name),
    ),
    state.lessons,
    state.selectedLessonId,
    minuteOfViewedDay(),
  );
  if (r.error) {
    if (strict) {
      state.message = { bad: 1, t: r.error };
    } else {
      state.hint = r.error;
    }
    return render();
  }
  r.keep = save;
  if (r.point) {
    if (save) {
      state.message = { bad: 1, t: "Точку отложить нельзя: она сразу стоит в МЭШ и ждёт срока." };
      return render();
    }
    if (r.point.d) {
      r.until = core.pointDay(r.point, today());
      if (!r.until) {
        state[strict ? "message" : "hint"] = strict
          ? { bad: 1, t: "Такого срока впереди нет. Проверь число." }
          : "Такого срока впереди нет. Проверь число.";
        return render();
      }
    }
  }
  return fillPlan(r, my);
}

// ===== src/page/journal/plan.js =====
/**
 * План: что поставим и куда. Заполняем данными МЭШ, решаем, можно ли отправлять. Показывает его panel/plan-card.js.
 */

/** Дополнить план данными МЭШ: вид работы, тема, что уже стоит. */
async function fillPlan(r, my) {
  state.message = null;
  r.at = Date.now();
  state.plan = r;
  if (r.kind !== "marks") {
    return render();
  }
  if (r.keep && r.items.some(i => i.grade === "Н" || i.del)) {
    state.plan = null;
    state.message = { bad: 1, t: "Отложить можно только отметку, не «Н»." };
    return render();
  }
  r.lines = r.items.map(i => ({ ...i, pick: i.cands.length === 1 ? i.cands[0].id : "" }));
  r.many = r.all !== undefined;
  r.away = [];
  r.have = [];
  r.grades = r.lines.some(l => l.grade !== "Н" && !l.del);
  r.abs = r.lines.some(l => l.grade === "Н" && !l.del);
  r.anyAbs = r.lines.some(l => l.grade === "Н");
  r.killMark = r.lines.some(l => l.del && l.grade !== "Н");
  r.forms = [];
  r.wait = true;
  r.twin = state.lessons.filter(l => l.groupId === r.lesson.groupId && l.id !== r.lesson.id);
  render();
  try {
    if (
      !state.marks[r.lesson.id] ||
      Date.now() - state.marksLoadedAt[r.lesson.id] > 15000 ||
      (r.grades && !r.lesson.theme)
    ) {
      await loadMarks(r.lesson.id);
    }
    if (r.anyAbs) {
      for (const l of r.twin) {
        if (!absences[l.id]) {
          await loadAbsences(l.id);
        }
      }
      if (!absences[r.lesson.id]) {
        await loadAbsences(r.lesson.id);
      }
    }
    if (r.grades || r.killMark) {
      Object.assign(r, await prepareLesson(r.lesson));
      if (state.lessonSetup && state.lessonSetup.lid === r.lesson.id && state.lessonSetup.form) {
        r.form = state.lessonSetup.form;
      } // тот столбец, что открыт
      for (const l of r.lines) {
        if (l.form && l.grade !== "Н") {
          const f = r.forms.find(x => core.norm(x.name) === core.norm(l.form));
          if (!f) {
            throw new MeshError(`У этого предмета нет вида работы «${l.form}».`);
          }
          l.fid = f.id;
        }
      }
    }
    if (r.point && !r.until) {
      await loadNextLessonDay(r.lesson.groupId).catch(() => {});
      r.until = pointDayOf(r.lesson.groupId);
    }
    if (r.many) {
      // Массовая отметка: отсутствующих и тех, у кого такая уже стоит, пропускаем
      const a = absences[r.lesson.id];
      const mk = state.marks[r.lesson.id] || {};
      r.lines = r.lines.filter(l => {
        if (!l.all) {
          return true;
        }
        const nm = l.cands[0].name;
        if (a && a[l.pick]) {
          r.away.push(nm);
          return false;
        }
        if (
          (mk[l.pick] || []).some(m => m.v === String(l.grade) && m.form === (l.fid || r.form) && !m.until === !r.point)
        ) {
          r.have.push(nm);
          return false;
        }
        return true;
      });
    }
  } catch (e) {
    if (my === planVersion) {
      state.plan = null;
      state.message = { bad: 1, t: e.message };
    }
  }
  r.wait = false;
  r.at = Date.now();
  if (my === planVersion) {
    render();
  }
}

/** Вид работы строки плана. */
const formOfLine = (p, l) => p.forms.find(f => f.id === (l.fid || p.form));

const formsOfPlan = p =>
  p && p.kind === "marks" && p.grades
    ? [
        ...new Set(
          p.lines
            .filter(l => !l.del && l.grade !== "Н")
            .map(l => formOfLine(p, l))
            .filter(Boolean),
        ),
      ]
    : [];

/** Нужно ли выбрать вид работы. */
const planNeedsForm = p => p.lines.some(l => !l.del && l.grade !== "Н" && !l.fid);

const planPhotoWarning = p => formsOfPlan(p).map(photoWarning).filter(Boolean)[0] || null;

function onEnterPressed() {
  if (
    state.plan &&
    (state.plan.killMark ||
      (state.plan.lines &&
        state.plan.lines.some(
          l => l.del && l.grade === "Н" && isExcusedAbsence((absences[state.plan.lesson.id] || {})[l.pick]),
        )))
  ) {
    return;
  }
  if (planPhotoWarning(state.plan)) {
    return;
  } // такое — только осознанным нажатием кнопки
  // Enter отправляет только то, что уже показано на экране не меньше полсекунды
  if (state.plan && !state.plan.wait && Date.now() - state.plan.at > 500) {
    return sendPlan();
  }
  if (!state.plan) {
    previewCommand(true);
  }
}

// На какие уроки ещё нужно поставить «Н» (отметка — всегда на один выбранный)
const lessonsToWrite = (p, l) =>
  l.grade !== "Н"
    ? l.del && !markToRemove(p, l)
      ? []
      : [p.lesson.id]
    : [p.lesson.id, ...(p.both ? p.twin.map(x => x.id) : [])].filter(
        id =>
          absences[id] &&
          !!absences[id][l.pick] === !!l.del &&
          !(l.del && id !== p.lesson.id && isExcusedAbsence(absences[id][l.pick])),
      );

// Какую именно отметку убираем: последнюю из одинаковых (не ту, что уже взята другой строкой)
function markToRemove(p, l) {
  const same = p.lines.filter(x => x.del && x.grade === l.grade && x.pick === l.pick && x.fid === l.fid);
  const have = ((state.marks[p.lesson.id] || {})[l.pick] || [])
    .filter(m => m.v === String(l.grade) && !m.until && (!l.fid || m.form === l.fid))
    .sort((a, c) => (c.form === p.form) - (a.form === p.form) || c.id - a.id);
  return have[same.indexOf(l)] || null;
}

/** Почему план нельзя отправить: текст для учителя, «wait» или null. */
function planBlocker(p) {
  if (p.keep && p.kind === "marks") {
    return p.wait
      ? "wait"
      : p.lines.some(l => !l.pick)
        ? "Выбери, кого ты имела в виду."
        : planNeedsForm(p) && !p.form
          ? "Выбери вид работы."
          : null;
  }
  if (p.keep) {
    return "Отложить можно только отметку.";
  }
  if (isFutureDay() && p.kind === "marks") {
    return "Этот день ещё не наступил: отметки и Н ставить рано.";
  }
  if (p.kind !== "marks") {
    return null;
  }
  if (p.wait) {
    return "wait";
  }
  if (p.many && !absences[p.lesson.id]) {
    return "Не смогла узнать, кого нет на уроке, поэтому всем сразу не ставлю. Нажми «Настройки» → «Что-то не так?» → «Загрузить уроки заново».";
  }
  if (!p.lines.length) {
    return p.all === "Н"
      ? "Ставить некому: Н уже у всех."
      : "Ставить некому: у всех, кто на уроке, эта отметка уже есть.";
  }
  if (p.anyAbs && !absences[p.lesson.id]) {
    return "Не смогла прочитать отметки об отсутствии. Нажми «Настройки» → «Что-то не так?» → «Загрузить уроки заново».";
  }
  if (p.grades && !p.forms.length) {
    return "МЭШ не отдал список видов работ для этого предмета, отметку поставить не могу.";
  }
  if (p.grades && !p.theme && p.choices.length) {
    return "Выбери тему урока: в расписании МЭШ она не указана.";
  }
  if (p.grades && !p.theme) {
    return `Не нашла номер темы этого урока в данных МЭШ. Открой журнал этого класса и нажми F5. Если не поможет, ${REPORT.send}.`;
  }
  if (p.lines.some(l => !l.pick)) {
    return "Выбери, кого ты имела в виду.";
  }
  if (!p.lines.some(l => lessonsToWrite(p, l).length)) {
    return p.lines.every(l => l.del)
      ? "Убирать нечего: этого нет на выбранном уроке."
      : "Это уже так и стоит в журнале.";
  }
  if (p.grades && planNeedsForm(p) && !p.form) {
    return "Выбери вид работы.";
  }
  return null;
}

// ===== src/page/journal/send-plan.js =====
/**
 * Отправка плана в МЭШ и проверка по журналу.
 */

/** Отправить план и проверить результат по журналу. */
async function sendPlan() {
  const p = state.plan;
  if (!p || state.busy || planBlocker(p)) {
    return;
  }
  clearTimeout(previewTimer);
  if (p.kind === "hw") {
    const ls = p.lessons || [p.lesson];
    const t = p.text;
    ls.forEach(l => saveDraft(l.groupId, t));
    state.plan = null;
    setCommandText("");
    if (isFutureDay()) {
      state.message = { t: `Сохранила заготовку ДЗ: ${ls.map(l => l.group).join(", ")}. Задать можно в день урока.` };
      return render();
    }
    return assignHomework(ls, () => t);
  }
  if (p.keep) {
    const L = p.lesson;
    updatePostponed(a => [
      ...a,
      ...p.lines.map(l =>
        newPostponed(
          L,
          studentsOfLesson(L.id).find(s => s.id === l.pick),
          l.grade,
          formOfLine(p, l).name,
        ),
      ),
    ]);
    const n = p.lines.length;
    state.plan = null;
    setCommandText("");
    state.message = { t: `Отложила отметок: ${n}. В МЭШ не отправляла.` };
    return render();
  }
  if (state.day !== viewedDay()) {
    state.plan = null;
    state.message = { bad: 1, t: "Наступил новый день. Повтори команду." };
    return loadDay();
  }
  state.busy = true;
  state.message = null;
  render();
  await allWritesDone();
  if (p.kind === "nohw") {
    const L = p.lesson;
    try {
      let st = await loadHomework(L, true);
      if (st.none) {
        state.message = { t: "«Без ДЗ» на этот урок уже стоит." };
      } else if (st.items.length) {
        state.message = { bad: 1, t: "На этом уроке ДЗ уже задано. Если оно лишнее, убери его в самом МЭШ." };
      } else if (!st.next) {
        state.message = { warn: 1, t: `${L.group}: это последний урок в расписании МЭШ, отмечать «без ДЗ» не к чему.` };
      } else {
        // Если МЭШ твёрдо ответил отказом и запись не появилась, пробуем другой вид запроса; при обрыве связи не повторяем
        let err = null;
        const full = {
          group_id: L.groupId,
          date: toRuDate(st.next),
          created_by: +authHeaders["profile-id"],
          date_assigned_on: toRuDate(st.base),
          subject_id: L.subjectId,
        };
        const bare = { ...full };
        delete bare.subject_id;
        const tpl = settings.get().nohwTpl;
        const known = { ...full, teacher_id: full.created_by, updated_by: full.created_by };
        const like =
          tpl &&
          Object.fromEntries(
            Object.entries(tpl)
              .filter(([k]) => k !== "id")
              .map(([k, v]) => [k, k in known ? known[k] : v]),
          );
        const tries = like
          ? [["journalw", like]]
          : [
              ["journalw", full],
              ["journalw", bare],
              st.base !== state.day
                ? ["journalw", { ...bare, date_assigned_on: toRuDate(state.day) }]
                : ["teacherweb", bare],
            ];
        for (const [sub, body] of tries) {
          err = null;
          try {
            await api("POST", CORE_API + "/homework_absences", { sub, body });
          } catch (e) {
            err = e;
          }
          st = await loadHomework(L, true);
          if (st.none || !err || !(err.status >= 400) || err.status === 401) {
            break;
          }
        }
        state.message = st.none
          ? { t: `✓ ${L.group}: «без ДЗ» сохранено, проверила в МЭШ.` }
          : {
              bad: 1,
              diag: 1,
              t:
                "«Без ДЗ» не сохранилось" +
                (err ? ": " + err.message : "") +
                ". Нажми один раз «Без домашнего задания» в самом МЭШ, я запомню, как он это делает.",
            };
        if (st.none && state.day === today()) {
          markHomeworkDone(L.groupId, true, true);
        }
      }
    } catch (e) {
      state.message = { bad: 1, t: "Не смогла проверить результат: " + e.message + ". Посмотри в журнале." };
    }
  } else {
    const lid = p.lesson.id;
    const ok = [];
    const bad = [];
    const made = [];
    const madeAbs = [];
    const skip = [];
    const gone = [];
    const back = [];
    const fresh = [];
    let stop = false;
    for (const l of p.lines) {
      if (l.del && l.grade !== "Н") {
        l.kill = markToRemove(p, l);
      }
    }
    for (const l of p.lines) {
      const st = studentsOfLesson(lid).find(s => s.id === l.pick);
      const title =
        `${st.name} — ${l.del ? "убрано " : ""}${p.until ? "точка " : ""}${l.grade}` +
        (l.fid && l.grade !== "Н" ? ` (${formOfLine(p, l).name})` : "");
      if (stop) {
        break;
      }
      if (l.del && l.grade !== "Н") {
        const v = l.kill;
        if (!v) {
          skip.push(`${st.name} (${l.grade} не стоит)`);
          continue;
        }
        let err = null;
        try {
          await api("DELETE", `${CORE_API}/marks/${v.id}`);
        } catch (e) {
          err = e;
        }
        try {
          const stands = by => (by[st.id] || []).some(m => m.id === v.id);
          const now = stands(
            await readBack(
              "отметка снята",
              () => loadMarks(lid),
              by => !stands(by),
              err,
            ),
          );
          if (!now) {
            ok.push(title);
          } else {
            bad.push(`${st.name} — ${l.grade} не убралась${err ? ` (${err.message})` : ""}`);
          }
        } catch (e) {
          bad.push(`${title}? Не смогла проверить, посмотри в журнале`);
          stop = true;
        }
        continue;
      }
      if (l.grade === "Н") {
        const ids = lessonsToWrite(p, l);
        if (!ids.length) {
          skip.push(st.name);
          continue;
        }
        for (const id of ids) {
          const t2 = p.both ? `${title} (${lessonById(id).begin})` : title;
          let err = null;
          const old = (absences[id] || {})[st.id];
          try {
            if (l.del) {
              await removeAbsence(old);
            } else {
              await api("POST", CORE_API + "/attendances", {
                body: {
                  absence_reason_id: REASON_BY_TEACHER,
                  schedule_lesson_id: id,
                  student_profile_id: st.id,
                  teacher_id: +authHeaders["profile-id"],
                },
              });
            }
          } catch (e) {
            err = e;
          }
          const now = await readBack(
            l.del ? "Н снята" : "Н поставлена",
            () => loadAbsences(id),
            x => !!x[st.id] === !l.del,
            err,
          ).catch(() => null);
          const a = now && now[st.id];
          if (l.del && now && !a) {
            ok.push(t2);
            if (!isExcusedAbsence(old)) {
              gone.push({ lid: id, sid: st.id, reason: old.reason });
            }
          } else if (l.del && now) {
            bad.push(`${st.name} — Н не убралась${err ? ` (${err.message})` : ""}`);
          } else if (a) {
            ok.push(t2);
            madeAbs.push({ id: a.id, lid: id });
          } else {
            bad.push(
              t2 +
                (now
                  ? err
                    ? ` (${err.message})`
                    : " (в журнале не появилась)"
                  : " (не смогла проверить, посмотри в журнале)"),
            );
            if (!now || (err && err.status === 401)) {
              stop = true;
              break;
            }
          }
        }
        continue;
      }
      fresh.push({ l, st, title, f: formOfLine(p, l) });
    }
    if (fresh.length && !stop) {
      let before = null;
      try {
        before = new Set(
          Object.values(await loadMarks(lid, true))
            .flat()
            .map(m => m.id),
        );
      } catch (e) {
        bad.push(`Не прочитала журнал: ${e.message}. Ничего из новых отметок не отправляла`);
      }
      for (let k = 0; before && k < fresh.length && !stop; k += 4) {
        state.progressText = `Отправляю ${Math.min(k + 4, fresh.length)} из ${fresh.length}…`;
        render();
        await Promise.all(
          fresh.slice(k, k + 4).map(async q => {
            q.sent = true;
            try {
              await api("POST", CORE_API + "/marks", {
                body: markBody({
                  lid,
                  sid: q.st.id,
                  v: q.l.grade,
                  form: q.f.id,
                  gs: q.f.gs,
                  theme: p.theme,
                  until: p.until,
                }),
              });
            } catch (e) {
              q.err = e;
              if (e.status === 401 || !e.status) {
                stop = true;
              }
            }
          }),
        );
      }
      if (before) {
        // Верим журналу, а не ответам: перечитываем и ищем каждую новую отметку
        let now = null;
        const sent = fresh.filter(q => q.sent && !q.err).length;
        const added = by =>
          Object.values(by)
            .flat()
            .filter(m => !before.has(m.id)).length;
        try {
          now = await readBack(
            "отметки",
            () => loadMarks(lid, true),
            by => added(by) >= sent,
          );
        } catch (e) {
          try {
            now = await loadMarks(lid, true);
          } catch {}
        }
        const taken = new Set();
        for (const q of fresh.filter(q => q.sent)) {
          if (!now) {
            bad.push(`${q.title} (не смогла проверить, посмотри в журнале)`);
            continue;
          }
          const got = (now[q.st.id] || []).find(
            m =>
              !before.has(m.id) &&
              !taken.has(m.id) &&
              m.v === String(q.l.grade) &&
              (m.until || null) === (p.until || null) &&
              (m.form === undefined || m.form === q.f.id),
          );
          if (got) {
            taken.add(got.id);
            ok.push(q.title);
            made.push(got.id);
            if (q.l.later) {
              const x = q.l.later;
              back.push(x);
              updatePostponed(a => a.filter(y => y.id !== x.id));
            }
          } else {
            bad.push(q.title + (q.err ? ` (${q.err.message})` : " (в журнале не появилась)"));
          }
        }
      }
    }
    const photo = made.length && planPhotoWarning(p);
    const seenL = p.both ? 0 : p.lines.length - ok.length - bad.length - skip.length;
    const rest = Math.max(0, seenL);
    if (made.length || madeAbs.length || gone.length) {
      state.undoStack.push({
        lid,
        ids: made,
        abs: madeAbs,
        back: gone,
        later: back,
        t: ok.length > 6 ? `отметок ${ok.length}` : ok.join(", "),
      });
    }
    state.progressText = null;
    state.daySummary = null;
    recountSoon();
    state.message = {
      reload: ok.length > 0,
      diag: bad.length > 0,
      bad: bad.length > 0,
      t: [
        ok.length &&
          (ok.length > 6 ? `✓ В журнале: отметок ${ok.length} из ${p.lines.length}` : "✓ В журнале: " + ok.join(", ")),
        bad.length && "✕ Не поставлено: " + bad.join(", "),
        skip.length && "Пропустила, менять нечего: " + skip.join(", "),
        stop && "Остановилась, остальное не отправляла.",
        rest > 0 && !stop && `Остановилась, не отправлено ещё: ${rest}`,
        photo && "📷 Не забудь загрузить фото работ.",
      ]
        .filter(Boolean)
        .join("\n"),
    };
    if (made.length) {
      p.lesson.theme = +p.theme;
      saveTheme(lid, +p.theme);
    }
    const o = settings.get();
    if (p.grades && planNeedsForm(p)) {
      (o.forms = o.forms || {})[p.lesson.subjectId] = p.form;
    }
    settings.set(o);
    state.selectedLessonId = lid;
  }
  state.busy = false;
  state.plan = null;
  state.hint = null;
  if (!state.message.bad) {
    setCommandText("");
  }
  render();
}

// ===== src/page/journal/undo.js =====
/**
 * Отмена последнего действия на открытом уроке.
 */

// at — урок, на котором была открыта панель, если отметка стоит на другом (закрыли точку с прошлого урока).
// Отмена относится к открытому уроку: на других вкладках и в других классах её не показываем
const undoForSelected = () => state.undoStack.filter(u => [u.lid, u.at].includes(state.selectedLessonId)).pop();

/** Слово на кнопке. Что именно отменится, говорит подсказка: целиком в строку не помещается. */
const undoWord = u => (/убран/.test(u.t) && !/,/.test(u.t) ? "Вернуть" : "Отменить");

/** Отменить последнее действие. */
async function undo() {
  const u = undoForSelected();
  if (!u || state.busy || pendingClicks.size) {
    return;
  }
  if (u.postponed) {
    // отложенное живёт только здесь, МЭШ не трогаем
    const { added, removed } = u.postponed;
    updatePostponed(a => (removed ? [...a, removed] : a.filter(x => x.id !== added.id)));
    state.undoStack = state.undoStack.filter(x => x !== u);
    state.message = { t: "Отменила: " + u.t };
    return render();
  }
  state.busy = true;
  render();
  if (u.rewritten) {
    const { id, mark, comment } = u.rewritten;
    const isBack = await rewriteComment(id, mark, comment).catch(() => false);
    if (isBack) {
      state.undoStack = state.undoStack.filter(x => x !== u);
    }
    state.message = isBack
      ? { reload: 1, t: "Отменила: " + u.t }
      : { bad: 1, reload: 1, t: "Не отменилось, проверь журнал: " + u.t };
    state.busy = false;
    return render();
  }
  const backM = [];
  for (const m of u.marks || []) {
    let ok = false;
    try {
      const was = new Set(((await loadMarks(m.lid))[m.sid] || []).map(x => x.id));
      await api("POST", CORE_API + "/marks", { body: markBody(m) }).catch(() => {});
      const isBack = by => (by[m.sid] || []).some(x => !was.has(x.id) && x.v === String(m.v));
      ok = isBack(await readBack("отметка возвращена", () => loadMarks(m.lid), isBack));
    } catch {}
    if (!ok) {
      backM.push(m);
    }
  }
  u.marks = backM;
  for (const id of u.ids) {
    await api("DELETE", `${CORE_API}/marks/${id}`).catch(() => {});
  }
  for (const a of u.abs || []) {
    await api("DELETE", `${CORE_API}/attendances/${a.id}`).catch(() => {});
  }
  for (const a of u.back || []) {
    await api("POST", CORE_API + "/attendances", {
      body: {
        absence_reason_id: a.reason,
        schedule_lesson_id: a.lid,
        student_profile_id: a.sid,
        teacher_id: +authHeaders["profile-id"],
      },
    }).catch(() => {});
  }
  try {
    // что ещё не вернулось: отметки, поставленные Н, снятые Н
    const readLeft = async () => {
      const marks = Object.values(await loadMarks(u.lid))
        .flat()
        .map(m => m.id);
      const lessonAbsences = async lid => {
        const m = await loadAbsences(lid);
        if (!m) {
          throw new MeshError("не прочитала отсутствия");
        }
        return m;
      };
      const rest = { ids: u.ids.filter(i => marks.includes(i)), abs: [], back: [] };
      for (const a of u.abs || []) {
        if (Object.values(await lessonAbsences(a.lid)).some(x => x.all.some(y => y.id === a.id))) {
          rest.abs.push(a);
        }
      }
      for (const a of u.back || []) {
        if (!(await lessonAbsences(a.lid))[a.sid]) {
          rest.back.push(a);
        }
      }
      return rest;
    };
    const rest = await readBack("отмена", readLeft, x => !x.ids.length && !x.abs.length && !x.back.length);
    const { ids: left, abs: leftA, back: leftB } = rest;
    u.abs = leftA;
    u.back = leftB;
    const restU = left.length + leftA.length + leftB.length + backM.length;
    state.message = restU
      ? { bad: 1, reload: 1, t: "Отменилось не всё, проверь журнал: " + u.t }
      : { reload: 1, t: "Отменила: " + u.t };
    u.ids = left;
    if (!restU) {
      state.undoStack = state.undoStack.filter(x => x !== u);
      if (u.later && u.later.length) {
        updatePostponed(a => [...a, ...u.later]);
      }
    }
    recountSoon();
  } catch (e) {
    state.message = { bad: 1, t: "Не смогла проверить отмену: " + e.message };
  }
  state.busy = false;
  render();
}

// ===== src/page/journal/postponed.js =====
/**
 * Отложенные отметки: записаны здесь, в МЭШ ещё не отправлены. Показываются в «Делах».
 */

/** Все отложенные отметки. */
const postponed = () => settings.get().later || [];

const updatePostponed = f => {
  const o = settings.get();
  o.later = f(o.later || []);
  settings.set(o);
};

const postponedFor = l => postponed().filter(x => x.gid === l.groupId);

/** Такие же отложенные отметки ученика: та же цифра за ту же работу. */
const postponedLike = (l, st, g, form) =>
  postponedFor(l).filter(x => x.sid === st.id && x.grade === +g && x.form === form);

const newPostponed = (l, st, g, form) => ({
  id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
  sid: st.id,
  name: st.name,
  gid: l.groupId,
  group: l.group,
  grade: +g,
  form: form || null,
  from: state.day,
});

/** Отложить отметку или убрать её из отложенных. */
function postponeMark(l, st, g) {
  const f =
    state.lessonSetup &&
    state.lessonSetup.lid === l.id &&
    state.lessonSetup.forms.find(x => x.id === state.lessonSetup.form);
  if (!f) {
    return askWorkForm(l, st, g);
  }
  const same = postponedLike(l, st, g, f.name)[0];
  const added = same ? null : newPostponed(l, st, g, f.name);
  updatePostponed(a => (same ? a.filter(x => x.id !== same.id) : [...a, added]));
  state.undoStack.push({
    lid: l.id,
    ids: [],
    postponed: { added, removed: same || null },
    t: `${st.name} — ${g} ${same ? "убрана из отложенных" : "отложена"}`,
  });
  state.message = {
    t: same ? `${st.name} — ${g}: убрала из отложенных` : `${st.name} — ${g}: отложила`,
  };
  render();
}

/** Поставить отложенные отметки на этот урок (через предпросмотр). */
function planPostponed(l) {
  const ls = postponedFor(l).map(x => ({ x, st: studentsOfLesson(l.id).find(s => s.id === x.sid) }));
  const ok = ls.filter(q => q.st);
  if (!ok.length) {
    state.message = { bad: 1, t: "Этих учеников нет в списке класса на этом уроке." };
    return render();
  }
  state.tab = "les";
  state.postponeMode = state.pointMode = false;
  planVersion++;
  setCommandText("");
  fillPlan(
    {
      kind: "marks",
      lesson: l,
      items: ok.map(({ x, st }) => ({
        word: st.name,
        grade: x.grade,
        form: x.form,
        del: false,
        fuzzy: false,
        later: x,
        cands: [st],
      })),
    },
    planVersion,
  );
}

// Соседние уроки классов, у которых в открытый день урока нет: группа → { day, past, next }
const nearLessons = {};

/** Последний прошедший и ближайший уроки класса: { past: { d, id }, next: день } или null, пока не узнали. */
function lessonsNear(gid) {
  const known = nearLessons[gid];
  if (!known || known.day !== today()) {
    nearLessons[gid] = { day: today() };
    loadSchedule({ group_ids: gid, from: shiftDay(today(), -28), to: shiftDay(today(), 45) })
      .then(items => {
        const days = items
          .filter(i => !i.cancelled && !isGivenAway(i) && dayOfItem(i))
          .map(i => ({ d: dayOfItem(i), id: i.id }))
          .sort((a, b) => a.d.localeCompare(b.d));
        nearLessons[gid].past = days.filter(x => x.d <= today()).pop() || null;
        nearLessons[gid].next = (days.find(x => x.d > today()) || {}).d || null;
        render();
      })
      .catch(() => {});
  }
  return "next" in nearLessons[gid] ? nearLessons[gid] : null;
}

/** Название группы по номеру; не знаем — «класс». */
const groupNameOf = gid => (quarterClasses().find(x => x.groupId === gid) || {}).group || "класс";

/** Урока в открытый день нет: поставить на прошедший или подождать следующего. */
function postponedElsewhere(gid) {
  const near = lessonsNear(gid);
  if (!near) {
    return null;
  }
  const next = near.next ? `Следующий урок ${dayShort(near.next)}.` : "Впереди уроков в расписании нет.";
  return el(
    "div",
    { className: "row lh" },
    el("span", { className: "s", style: "flex:1" }, next),
    near.past &&
      el(
        "button",
        {
          disabled: state.busy || state.loading,
          title: "Открою этот урок и покажу список перед отправкой",
          onclick: async () => {
            state.tab = "les";
            await openDay(near.past.d, near.past.id, true, groupNameOf(gid));
            const l = lessonById(near.past.id);
            if (l) {
              planPostponed(l);
            }
          },
        },
        `Поставить на ${dayShort(near.past.d)}`,
      ),
  );
}

/** Строка точки: чья, до какого дня, и в ней же «сдал на…». */
function pointRow(p) {
  const closing = state.closingPoint === p.id;
  return el(
    "div",
    { className: "st pt" + (closing ? " closing" : "") },
    el("span", { title: `${p.name}. ${p.group}` }, p.name),
    closing
      ? closingButtons(p)
      : el(
          "i",
          { className: isPointDueSoon(p) ? "soon" : "" },
          `${(core.classOf(p.group) || "").toUpperCase()}, до ${dayShort(p.until)}`,
        ),
    pointBadge(p),
  );
}

/** На какой урок предложить отложенное: открытый, идущий сейчас, последний прошедший, первый. */
function likelyLesson(lessons) {
  const now = minuteOfViewedDay();
  return (
    lessons.find(l => l.id === state.selectedLessonId) ||
    lessons.find(l => core.mins(l.begin) <= now && now < core.mins(l.end)) ||
    lessons.filter(l => core.mins(l.end) <= now).pop() ||
    lessons[0]
  );
}

/** «Поставить на 2 урок»; если уроков у класса в этот день несколько, можно выбрать любой. */
function postponedLessonButtons(gid) {
  const lessons = isFutureDay() ? [] : state.lessons.filter(l => l.groupId === gid && !l.given);
  const likely = likelyLesson(lessons);
  const button = (l, text) =>
    el(
      "button",
      {
        className: lessons.length > 1 && l === likely ? "go" : "",
        "aria-label": `Поставить на ${core.nth(state.lessons, l)} урок`,
        title: `${l.begin}–${l.end}. Сначала покажу список`,
        disabled: state.busy,
        onclick: () => {
          state.tab = "les";
          selectLesson(l.id).then(() => planPostponed(l));
        },
      },
      text,
    );
  if (lessons.length < 2) {
    return lessons.map(l => button(l, `Поставить на ${core.nth(state.lessons, l)} урок`));
  }
  return [
    el("span", { className: "s" }, "Поставить на урок"),
    lessons.map(l => button(l, String(core.nth(state.lessons, l)))),
  ];
}

/** Отложенные отметки одного класса: куда поставить и список. */
function postponedGroup(gid, marks) {
  return el(
    "div",
    { className: "lgrp" },
    el("div", { className: "row lh", style: "justify-content:flex-end" }, postponedLessonButtons(gid)),
    !state.lessons.some(q => q.groupId === gid) && postponedElsewhere(gid),
    pupilTable(
      [{ wide: true }, "", "", "", ""],
      marks.map(x => ({
        cells: [
          el("span", { title: x.name }, x.name),
          el("i", { title: x.form || "" }, x.form || "вид не выбран"),
          el("i", { title: "Получена " + toRuDate(x.from) }, toRuDate(x.from).slice(0, 5)),
          el("b", { className: "cnt" }, String(x.grade)),
          el(
            "button",
            {
              "aria-label": `Удалить из отложенных: ${x.name} ${x.grade}`,
              title: "Удалить",
              onclick: () => {
                updatePostponed(q => q.filter(y => y.id !== x.id));
                render();
              },
            },
            "×",
          ),
        ],
      })),
    ),
  );
}

// ===== src/page/journal/voice.js =====
/**
 * Голосовой ввод через Web Speech API; если он недоступен, подсказываем Win + H.
 */

let speechRecognition = null;
let micFailures = 0;

const WIN_H_HINT =
  "Нажми Win + H и говори: откроется голосовой ввод Windows. Когда закончишь, проверь список и нажми «Поставить».";

/** Включить или выключить голосовой ввод. */
function toggleMic() {
  if (speechRecognition) {
    speechRecognition.stop();
    return;
  }
  if (micFailures > 1) {
    state.message = { t: WIN_H_HINT };
    render();
    return ui.inp.focus();
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    state.message = {
      bad: 1,
      t: "Этот браузер не распознаёт речь. Щёлкни в поле команды и нажми Win + H: это голосовой ввод Windows.",
    };
    return render();
  }
  speechRecognition = new SR();
  speechRecognition.lang = "ru-RU";
  speechRecognition.interimResults = true;
  speechRecognition.maxAlternatives = 1;
  let fin = "";
  let heard = "";
  let err = null;
  speechRecognition.onresult = e => {
    let t = "";
    for (const r of e.results) {
      t += r[0].transcript;
      if (r.isFinal) {
        fin = t;
      }
    }
    heard = t;
    setCommandText(t);
  };
  speechRecognition.onerror = e => (err = e.error);
  speechRecognition.onend = () => {
    speechRecognition = null;
    state.micOn = false;
    const said = (fin || heard).trim();
    if (said) {
      micFailures = 0;
      setCommandText(said);
      return previewCommand(true);
    }
    const m = {
      "not-allowed":
        "Браузер не пускает к микрофону. Нажми на значок слева от адреса school.mos.ru и разреши микрофон.",
      "audio-capture": "Микрофон не найден или выключен. Включи его и нажми кнопку ещё раз.",
      "no-speech": "Ничего не услышала. Нажми кнопку и скажи, например: «Таисия пять».",
      aborted: "Запись остановлена.",
    }[err || "no-speech"];
    if (!m) {
      micFailures++;
    }
    state.message = m
      ? { bad: err === "not-allowed" || err === "audio-capture", t: m }
      : { t: `Распознавание в браузере недоступно (${err}). ` + WIN_H_HINT };
    render();
    ui.inp.focus();
  };
  state.micOn = true;
  state.plan = null;
  state.message = { t: "Слушаю… Например: «поставь Казаковой пять»" };
  try {
    speechRecognition.start();
  } catch {
    speechRecognition = null;
    state.micOn = false;
    state.message = { bad: 1, t: "Не смогла включить микрофон. Попробуй Win + H." };
  }
  render();
}

// ===== src/page/quarter/attestation.js =====
/**
 * За какие периоды в классе ставят итоги: четверти, триместры или полугодия. МЭШ хранит это отдельно от учебного
 * календаря: дети могут учиться пятью модулями, а итоги получать за триместры.
 *
 * Где записано, что у класса, узнаём по порядку: карточка класса в МЭШ → итоги, которые уже стоят у ребят →
 * название расписания («2-8 классы»). Помним на учебный год: settings.att = { year, schedules, classes }.
 */

const attestationPeriods = {}; // период аттестации → его даты
const attestationNotes = { asked: false, cards: {} }; // для отчёта

const savedAttestation = () => {
  const saved = settings.get().att;
  return saved && saved.year === academicYearId() ? saved : { year: academicYearId(), schedules: {}, classes: {} };
};

/** Записать новое. Даты у классов меняются, поэтому прежние «Дела» о конце периода забываем. */
function saveAttestation(change) {
  const was = savedAttestation();
  const next = {
    ...was,
    schedules: { ...was.schedules, ...change.schedules },
    classes: { ...was.classes, ...change.classes },
  };
  if (!settingsKey() || JSON.stringify(next) === JSON.stringify(was)) {
    return;
  }
  const o = settings.get();
  o.att = next;
  settings.set(o);
  state.quarterDeals = null;
  state.quarterDealsAt = 0;
}

/** Названия периодов не спорят с их числом: две строки «четверть» — это не полугодия, а неполный ответ. */
const isNamedAs = (periods, type) => {
  const word = { q: /четв/i, h: /полуг|пг/i, t: /трим|тр|тм/i };
  return !periods.some(x =>
    Object.keys(word).some(t => t !== type && word[t].test(x.name || "") && !word[type].test(x.name)),
  );
};

/** Запомнить расписания аттестации из ответа МЭШ. */
function learnAttestation(d) {
  const schedules = {};
  walkObjects(d, o => {
    const from = core.isoDate(o.begin_date);
    const to = core.isoDate(o.end_date);
    if (o.id && from && to) {
      attestationPeriods[o.id] = { from, to };
    }
    const p = o.id && !o.deleted_at && core.periodsOf(o.periods);
    if (p && /^[qht]$/.test(p.type) && isNamedAs(o.periods, p.type)) {
      schedules[o.id] = { name: String(o.name || "").trim(), type: p.type, items: p.items };
    }
  });
  Object.keys(schedules).length && saveAttestation({ schedules });
}

/** Карточка класса: какое расписание аттестации к нему привязано. */
function learnClassUnits(d) {
  const classes = {};
  for (const x of asList(d).concat(d && !Array.isArray(d) ? [d] : [])) {
    for (const [k, v] of Object.entries((x && x.id && x) || {})) {
      if (/period|attestation/i.test(k)) {
        attestationNotes.cards[k] = Array.isArray(v) ? "список" : v === null ? "пусто" : typeof v;
      }
      const id = /^attestation_periods_schedule(_id)?$/.test(k) && (v && typeof v === "object" ? v.id : v);
      if (id) {
        classes["c" + x.id] = String(id);
      }
    }
  }
  Object.keys(classes).length && saveAttestation({ classes });
}

/** По стоящим итогам: к какому расписанию относится их период. */
function learnAttestationFromFinals(l) {
  const pupils = new Set((rosters[l.groupId] || []).map(s => String(s.id)));
  const { schedules } = savedAttestation();
  const found = new Set();
  for (const f of finalMarks.values()) {
    if (!f.del && f.pid && pupils.has(f.sid) && String(f.subj) === String(l.subjectId)) {
      Object.keys(schedules)
        .filter(id => schedules[id].items.some(x => String(x.id) === String(f.pid)))
        .forEach(id => found.add(id));
    }
  }
  found.size === 1 && saveAttestation({ classes: { ["g" + l.groupId]: [...found][0] } }); // разные — ученик пришёл из другой школы
}

/** «2-8 классы», «Полугодия 10-11», «9 класс»: подходит ли расписание классу с этим номером. */
function isForGrade(name, grade) {
  const ranges = [...name.matchAll(/(\d{1,2})\s*[-–—]\s*(\d{1,2})/g)].map(m => [+m[1], +m[2]]);
  const one = name.match(/(?:^|[^\d-])(\d{1,2})\s*-?\s*(?:е\s+)?кл/i);
  return ranges.length ? ranges.some(([a, b]) => a <= grade && grade <= b) : !!one && +one[1] === grade;
}

/** Расписание аттестации класса { name, type, items } или null, если не узнали. */
function attestationOf(l) {
  const { schedules, classes } = savedAttestation();
  const known = schedules[classes["c" + (l.raw || {}).class_unit_id]] || schedules[classes["g" + l.groupId]];
  if (known) {
    return known;
  }
  const grade = +(core.classOf(l.group) || "").split("-")[0];
  const fit = grade ? Object.values(schedules).filter(x => isForGrade(x.name, grade)) : [];
  return fit.length === 1 ? fit[0] : null; // подходят два — не угадываем
}

const classCardsAsked = new Set();

/** Узнать у МЭШ, за какие периоды в классе итоги. */
async function loadAttestation(l) {
  if (!attestationNotes.asked) {
    attestationNotes.asked = true;
    try {
      learnAttestation(
        await api("GET", CORE_API + "/attestation_periods_schedules", {
          q: { academic_year_id: academicYearId(), page: 1, per_page: 100 },
        }),
      );
    } catch {}
  }
  const id = (l.raw || {}).class_unit_id;
  const { schedules, classes } = savedAttestation();
  if (!id || classCardsAsked.has(id)) {
    return;
  }
  classCardsAsked.add(id);
  try {
    learnFixation(await api("GET", CORE_API + "/class_units/attestation_fixation", { q: { class_unit_id: id } }));
  } catch {}
  try {
    if (!classes["c" + id]) {
      learnClassUnits(await api("GET", `${CORE_API}/class_units/${id}`));
    }
    const mine = savedAttestation().classes["c" + id];
    if (mine && !schedules[mine] && !savedAttestation().schedules[mine]) {
      learnAttestation(await api("GET", `${CORE_API}/attestation_periods_schedules/${mine}`));
    }
  } catch {}
}

// ===== src/page/quarter/periods.js =====
/**
 * Учебные периоды: четверти, полугодия, триместры, и какой из них считать для класса.
 */

/** Запасные даты, если МЭШ их не отдал. */
const DEFAULT_PERIODS = {
  q: [
    ["01.09", "31.10"],
    ["01.11", "31.12"],
    ["01.01", "31.03"],
    ["01.04", "31.05"],
  ],
  h: [
    ["01.09", "31.12"],
    ["01.01", "31.05"],
  ],
  t: [
    ["01.09", "30.11"],
    ["01.12", "28.02"],
    ["01.03", "31.05"],
  ],
};

const PERIOD_NAMES = { q: "четверть", h: "полугодие", t: "триместр", m: "период" };

// Расписание периодов класса хранит сам МЭШ: у урока есть его номер (periods_schedule_id)
const attestationSamples = [];
const meshPeriods = {};
const periodsRequested = new Set();

/** Запомнить учебные периоды из ответа МЭШ. */
function learnPeriods(d) {
  walkObjects(d, o => {
    const id = o.id;
    if (!id || meshPeriods[id]) {
      return;
    }
    for (const [name, v] of Object.entries(o)) {
      if (/home_based/.test(name)) {
        continue; // надомное обучение ученика, а не периоды класса
      }
      const p = core.periodsOf(v);
      if (p) {
        meshPeriods[id] = p;
        break;
      }
    }
  });
}

/** Спросить у МЭШ периоды класса. */
async function loadPeriods(l) {
  const id = l.raw && l.raw.periods_schedule_id;
  if (!id || meshPeriods[id] || periodsRequested.has(id)) {
    return;
  }
  periodsRequested.add(id);
  const saved = (settings.get().perMesh || {})[id];
  if (saved && saved.v === 3 && saved.year === academicYearId()) {
    meshPeriods[id] = saved;
    return;
  }
  for (const u of [
    CORE_API + "/periods_schedules/" + id,
    PLAN_API + "/periods_schedules/" + id,
    CORE_API + "/periods_schedules?academic_year_id=" + academicYearId(),
    PLAN_API + "/periods_schedules?academic_year_id=" + academicYearId(),
  ]) {
    try {
      const d = await api("GET", u);
      learnPeriods(Array.isArray(d) || (d && d.id) ? d : { id, d });
      if (!meshPeriods[id]) {
        const p =
          core.periodsOf(d) ||
          (d &&
            !Array.isArray(d) &&
            String(d.id || id) === String(id) &&
            Object.values(d).map(core.periodsOf).find(Boolean));
        if (p) {
          meshPeriods[id] = p;
        }
      }
    } catch (e) {
      if (e.status === 401) {
        periodsRequested.delete(id);
        throw e;
      }
    }
    if (meshPeriods[id]) {
      const o = settings.get();
      (o.perMesh = o.perMesh || {})[id] = { ...meshPeriods[id], year: academicYearId(), v: 3 };
      settings.set(o);
      return;
    }
  }
}

let parsedMinimums = { text: null, rules: [] };

/** Минимумы: из настроек, а если их нет — из config/personal.js. */
const minimumText = () => {
  const own = settings.get().minText;
  return own !== undefined ? own : (window.__meshMine || {}).mins || "";
};

const minimumRules = () => {
  const text = minimumText();
  if (parsedMinimums.text !== text) {
    parsedMinimums = { text, rules: core.parseMins(text).rules }; // спрашивают на каждого ученика, разбираем один раз
  }
  return parsedMinimums.rules;
};

/** Минимум и период класса по списку учителя. */
const minimumGoal = l => core.target(l.group, l.subject, minimumRules());

// Чем считать: выбор учителя → отдельный календарь класса → список минимумов → аттестация класса в МЭШ → учебный
// календарь → номер класса. Учебный календарь (periods_schedule) описывает каникулы, а не аттестацию:
// у 11 класса там четверти, хотя итог за полугодие. Поэтому тип он подсказывает только для триместров и полугодий.
const periodType = l => {
  const g = minimumGoal(l);
  const m = meshPeriods[l.raw && l.raw.periods_schedule_id];
  const own = classCalendar(l, state.day || today()).type;
  const byMesh = (attestationOf(l) || (m && /^[th]$/.test(m.type) ? m : g)).type;
  const usual = g.own || byMesh;
  // «Для всех» выбраны триместры: они вместо четвертей, а полугодия старших остаются
  const common = usual === "q" && ownCalendar(state.day || today()).type === "t" ? "t" : usual;
  return (settings.get().ptype || {})[l.groupId] || own || common;
};

// Даты МЭШ под нужный тип: полугодие складываем из четвертей по Новому году
function meshPeriodsOfType(m, type) {
  if (!m) {
    return null;
  }
  if (m.type === type) {
    return m.items;
  }
  if (type !== "h" || !/^[qm]$/.test(m.type)) {
    return null;
  }
  const ny = +m.items[0].from.slice(0, 4) + 1 + "-01-01";
  const a = m.items.filter(x => x.from < ny);
  const b = m.items.filter(x => x.from >= ny);
  return a.length && b.length && a[a.length - 1].to < ny.slice(0, 5) + "01-15"
    ? [a, b].map((z, k) => ({
        name: `${k + 1} полугодие`,
        parts: z.map(x => x.id),
        from: z[0].from,
        to: z[z.length - 1].to,
      }))
    : null;
}

/**
 * Период, в который попадает открытый день; в каникулы — последний начавшийся.
 * { type, n, from, to, raw: ["ДД.ММ", "ДД.ММ"], name, source: "own" | "mesh" | "default" }
 */
const currentPeriod = l => periodOn(l, state.day || today());

/** Открыт день из другого периода, не сегодняшнего. */
const isOtherPeriod = l => currentPeriod(l).from !== periodOn(l, today()).from;

function periodOn(l, day) {
  const type = periodType(l);
  const own = calendarOf(l, day)[type];
  const mesh =
    meshPeriodsOfType(attestationOf(l), type) ||
    meshPeriodsOfType(meshPeriods[l.raw && l.raw.periods_schedule_id], type);
  const ranges = own || (mesh ? mesh.map(x => [x.from, x.to]) : fallbackPeriods(type, day));
  const inside = ranges.findIndex(([a, b]) => day >= a && day <= b);
  const n = inside >= 0 ? inside : Math.max(0, ranges.filter(([a]) => a <= day).length - 1);
  const [from, to] = ranges[n];
  const short = d => d.split("-").reverse().slice(0, 2).join(".");
  return {
    type,
    n,
    from,
    to,
    raw: [short(from), short(to)],
    source: own ? "own" : mesh ? "mesh" : "default",
    name: (!own && mesh && mesh[n].name) || `${n + 1} ${PERIOD_NAMES[type]}`,
  };
}

/** До конца периода класса две недели или меньше: пора показывать, кому не хватает отметок. */
const periodEndsSoon = l => currentPeriod(l).to <= shiftDay(viewedDay(), 14);

// ===== src/page/quarter/school-calendar.js =====
/**
 * Учебный календарь: границы четвертей, полугодий, триместров и каникулы.
 * Порядок доверия: даты учителя для этого класса → его даты для всех → МЭШ → примерные даты.
 *
 * settings.cal = { год: { q, h, t, off, type, classes: { "9-м": { type, q, h, t, off } } } }, есть только то, что задал учитель.
 * Общий type бывает только "t": у всех триместры вместо четвертей.
 */

/** Класс, к которому относятся даты: «9-м». Группы и предметы одного класса живут по одному календарю. */
const classKey = l => core.classOf(l.group) || l.group;

/** По одному уроку от каждого известного класса, по порядку. */
const calendarClasses = () => [...new Map(quarterClasses().map(l => [classKey(l), l])).values()];

/** Номера классов, для которых уже известен календарь МЭШ. */
const knownMeshPeriods = () =>
  [...state.lessons, ...(Array.isArray(state.myClasses) ? state.myClasses : [])]
    .map(l => meshPeriods[l.raw && l.raw.periods_schedule_id])
    .filter(Boolean);

/** Даты учителя на учебный год этого дня: { q, h, t, off }, лишь то, что он задал сам. */
const ownCalendar = day => (settings.get().cal || {})[core.schoolYearOf(day)] || {};

/** Примерные даты в нужном году. per — настройка старых версий, где даты хранились без года. */
function fallbackPeriods(type, day) {
  const year = core.schoolYearOf(day);
  const full = x => {
    const [d, m] = x.split(".").map(Number);
    return `${m >= 8 ? year : year + 1}-${pad2(m)}-${pad2(d)}`;
  };
  return ((settings.get().per || {})[type] || DEFAULT_PERIODS[type]).map(([a, b]) => [full(a), full(b)]);
}

/** Даты учителя только для этого класса. */
const classCalendar = (l, day) => (ownCalendar(day).classes || {})[classKey(l)] || {};

/** Даты учителя, которые действуют для класса: свои, а чего в них нет — общие. */
const calendarOf = (l, day) => ({ ...ownCalendar(day), ...classCalendar(l, day) });

/** Календари МЭШ: одного класса или всех известных. */
const meshCalendars = l => (l ? [meshPeriods[l.raw && l.raw.periods_schedule_id]].filter(Boolean) : knownMeshPeriods());

/** Границы периодов для класса или, без l, общие: { ranges, source: "own" | "mesh" | "default" }. */
function calendarPeriods(type, day, l) {
  const own = (l ? calendarOf(l, day) : ownCalendar(day))[type];
  if (own) {
    return { ranges: own, source: "own" };
  }
  const mesh = [...(l ? [l] : calendarClasses()).map(attestationOf).filter(Boolean), ...meshCalendars(l)]
    .map(m => meshPeriodsOfType(m, type))
    .find(Boolean);
  return mesh
    ? { ranges: mesh.map(x => [x.from, x.to]), source: "mesh" }
    : { ranges: fallbackPeriods(type, day), source: "default" };
}

/** Каникулы класса или, без l, общие: заданные учителем, а если их нет — перерывы из календаря МЭШ. */
function calendarHolidays(day, l) {
  const own = (l ? calendarOf(l, day) : ownCalendar(day)).off;
  if (own) {
    return { ranges: own, source: "own" };
  }
  const mesh = meshCalendars(l).find(m => m.breaks && m.breaks.length);
  return mesh ? { ranges: mesh.breaks, source: "mesh" } : { ranges: [], source: "default" };
}

/**
 * Каникулы, на которые приходится день: { range: [с, по], classes } или null.
 * classes — у кого каникулы («9-М»), null — у всех. Классы, чей календарь неизвестен, не считаем.
 */
function holidayOn(day) {
  const inside = ranges => ranges.find(([a, b]) => a <= day && day <= b);
  const known = calendarClasses()
    .map(l => ({ l, ...calendarHolidays(day, l) }))
    .filter(x => x.source !== "default");
  if (!known.length) {
    const range = inside(calendarHolidays(day).ranges);
    return range ? { range, classes: null } : null;
  }
  const free = known.filter(x => inside(x.ranges));
  return free.length
    ? {
        range: inside(free[0].ranges),
        classes: free.length === known.length ? null : free.map(x => classKey(x.l).toUpperCase()),
      }
    : null;
}

/**
 * Записать даты учителя. patch: { q, h, t, off }; null удаляет, и снова действуют даты МЭШ.
 * classes — для каких классов ("9-м"), пусто — для всех. type — по каким периодам считать; для всех важно
 * только «триместры»: они заменяют четверти, а «четверти» это отменяют.
 */
function saveCalendar(day, patch, classes = [], type = null) {
  const o = settings.get();
  const year = core.schoolYearOf(day);
  const cal = (o.cal = o.cal || {});
  const common = (cal[year] = cal[year] || {});
  const apply = target => {
    for (const [k, v] of Object.entries(patch)) {
      if (v) {
        target[k] = v;
      } else {
        delete target[k];
      }
    }
  };
  if (classes.length) {
    common.classes = common.classes || {};
    for (const key of classes) {
      const own = (common.classes[key] = common.classes[key] || {});
      apply(own);
      own.type = type;
    }
    // Прежний выбор «Считать по…» уступает новому
    for (const l of quarterClasses()) {
      if (classes.includes(classKey(l)) && o.ptype) {
        delete o.ptype[l.groupId];
      }
    }
  } else {
    apply(common);
    if (type === "t") {
      common.type = "t";
    } else if (type === "q" || type === null) {
      delete common.type;
    }
  }
  saveCalendarSettings(o);
}

/** Убрать отдельные даты классов: снова действуют общие. */
function dropClassCalendars(day, classes) {
  const o = settings.get();
  const own = ((o.cal || {})[core.schoolYearOf(day)] || {}).classes || {};
  classes.forEach(key => delete own[key]);
  saveCalendarSettings(o);
}

function saveCalendarSettings(o) {
  settings.set(o);
  // Подсчёты сделаны по старым датам
  Object.keys(markCounts).forEach(g => delete markCounts[g]);
  loadMarkCount(lessonById(state.selectedLessonId), true);
}

// ===== src/page/quarter/final-marks.js =====
/**
 * Отметки за период (четвертные, полугодовые), АЗ и НА: чтение и сверка со средним баллом.
 */

// Итог за период не числом (АЗ, НА, ОСВ…) — ученик в минимум не идёт. Плюс то, что учитель отметил сам.
const finalMarks = new Map();

let finalsUnavailable = false;
let finalSample = null;
let finalsInfo = null;
let debtSample = null;

/** Запомнить отметки за период из ответа МЭШ. */
function learnFinalMarks(d, url) {
  walkObjects(d, o => {
    const sid = o.student_profile_id || o.student_id;
    if (!sid || !o.id) {
      return;
    }
    let v = [o.name, o.manual_value, o.value, o.mark, o.grade_name, o.grade && (o.grade.origin || o.grade.name)].find(
      x => (typeof x === "string" && x.trim()) || typeof x === "number",
    );
    if (o.academic_debt === true) {
      v = "АЗ";
      debtSample = redact(o);
    } else if (o.attested === false) {
      v = "НПА"; // так этот итог подписан в самом журнале МЭШ
    } else if (o.no_mark === true) {
      v = "без отметки";
    }
    const plain = o.attested !== false && !o.academic_debt && !o.no_mark;
    if (plain && o.grade_system_type === "approve") {
      // записи настоящего МЭШ: зачёт — value 1, незачёт — value null
      v = o.value === 1 ? "зачёт" : o.value === null || o.value === 0 ? "незачёт" : "иной итог";
    } else if (v === undefined && o.grade_system_type && o.grade_system_type !== "five") {
      v = "иной итог"; // незнакомый вид: главное — не считать пустым и не ставить поверх
    }
    if (v === undefined) {
      finalMarks.delete(o.id); // значение убрали: прежнее больше не показываем
    }
    if (v === undefined || o.is_year_mark || o.year_mark) {
      return;
    }
    finalMarks.set(o.id, {
      sid: String(sid),
      gid: o.group_id,
      subj: o.subject_id,
      v: String(v).trim(),
      pid: o.attestation_period_id || o.period_id || null,
      day: core.isoDate(o.date) || core.isoDate(o.created_at),
      del: o.deleted_by != null || o.deleted_at != null,
    });
    finalSample = finalSample || { url: redactUrl(url), example: redact(o) };
  });
}

// Итоги приходят страницами по 300 и не всегда отобраны по группе, поэтому читаем до конца и помним по предмету
const finalsLoadedAt = {};

async function loadFinalMarks(l) {
  if (finalsUnavailable) {
    return;
  }
  const kids = (rosters[l.groupId] || []).map(x => String(x.id));
  const k0 = l.groupId + "|" + l.subjectId;
  const sj = "s|" + l.subjectId;
  if (Date.now() - Math.max(finalsLoadedAt[k0] || 0, finalsLoadedAt[sj] || 0) < 120000) {
    return;
  }
  const q = { academic_year_id: academicYearId(), group_ids: l.groupId, subject_id: l.subjectId, per_page: 300 };
  let all = [];
  let d;
  let page = 1;
  let mine = {};
  let wide_ = false;
  try {
    if (kids.length) {
      mine = { student_profile_ids: kids.join(",") };
    }
    do {
      try {
        d = asList(await api("GET", CORE_API + "/final_marks", { q: { ...q, ...mine, page } }));
      } catch (e) {
        if (page === 1 && kids.length && mine.student_profile_ids && e.status && e.status !== 401) {
          mine = {};
          d = asList(await api("GET", CORE_API + "/final_marks", { q: { ...q, page } }));
        } else {
          throw e;
        }
      }
      if (d.some(x => !kids.includes(String(x.student_profile_id)))) {
        wide_ = true;
      }
      all = all.concat(d);
    } while (d.length >= 300 && ++page <= 40);
    for (const [k, f] of finalMarks) {
      if ((wide_ || kids.includes(f.sid)) && String(f.subj) === String(l.subjectId)) {
        finalMarks.delete(k);
      }
    } // итог могли убрать или исправить; wide_ — МЭШ отдал весь предмет сразу
    learnFinalMarks(all, CORE_API + "/final_marks");
    finalsLoadedAt[wide_ ? sj : k0] = Date.now();
    finalsInfo = { pages: page, got: all.length, wide: wide_ };
  } catch (e) {
    if (e.status === 401) {
      throw e;
    }
    if (e.status) {
      finalsUnavailable = e.status;
    }
  }
}

/** Ключ «не считать». Не зависит от точных дат: учитель может их поправить. */
const skipKey = (l, sid) => {
  const p = currentPeriod(l);
  return `${l.groupId}|${sid}|${core.schoolYearOf(p.from)}${p.type}${p.n + 1}`;
};

/** Так ключ выглядел до версии 0.27. */
const oldSkipKey = (l, sid) => `${l.groupId}|${sid}|${currentPeriod(l).from}`;

/** Итог ученика за текущий период, как стоит в МЭШ: { id, v, pid } или null. */
function finalRecordOf(l, sid) {
  const p = currentPeriod(l);
  let best = null;
  for (const [id, f] of finalMarks) {
    if (
      f.del ||
      f.sid !== String(sid) ||
      (f.subj && String(f.subj) !== String(l.subjectId)) ||
      (f.gid && String(f.gid) !== String(l.groupId))
    ) {
      continue;
    }
    const ap = f.pid && attestationPeriods[f.pid];
    if (
      (ap
        ? ap.to >= p.from && ap.to <= shiftDay(p.to, 7)
        : !f.day || (f.day >= shiftDay(p.from, 20) && f.day <= shiftDay(p.to, 20))) &&
      (!best || String(f.day || "") >= String(best.day || ""))
    ) {
      best = { ...f, id };
    }
  }
  return best;
}

/** Только сам итог: «5», «АЗ», «зачёт» или null. */
const finalMarkOf = (l, sid) => (finalRecordOf(l, sid) || { v: null }).v;

/** Почему ученика не считаем: код из МЭШ, «не считаю» или null. */
function excludedReason(l, sid) {
  const v = finalMarkOf(l, sid); // сначала итог из МЭШ: он важнее ручного «Не считать»
  if (v && /[а-яa-z]/i.test(v)) {
    return v;
  }
  const skip = settings.get().skip || {};
  return skip[skipKey(l, sid)] || skip[oldSkipKey(l, sid)] ? "не считаю" : null;
}

// Какой итог выходит по среднему. Порог задаёт учитель: ,6 значит 4,60 → 5, а 4,59 → 4
const roundingThreshold = () => +(settings.get().round || 0.6);

/** Не ниже ли средний границы. Сравниваем то, что видит учитель: до сотых. */
const reaches = (average, limit) => Math.round(average * 100) / 100 + 1e-9 >= limit;

const suggestFinalMark = q =>
  q && q.w
    ? Math.max(2, Math.min(5, Math.floor(Math.round((q.sum / q.w) * 100) / 100 + 1 - roundingThreshold() + 1e-9)))
    : null;

/** Сверить отметки за период со средним: кому не поставлено, где не сходится. */
function checkFinals(l) {
  const c = countsOf(l);
  const st = rosters[l.groupId] || [];
  if (!c || !c.by || finalsUnavailable || !st.length) {
    return null;
  }
  const p = currentPeriod(l);
  const rows = st.map(x => {
    const q = c.by[x.id];
    const v = finalMarkOf(l, x.id);
    return { s: x, v, want: suggestFinalMark(q), avg: q && q.w ? q.sum / q.w : null };
  });
  const have = rows.filter(x => x.v !== null);
  if (!have.length && today() < shiftDay(p.to, -14)) {
    return null;
  } // до конца периода далеко, итогов ещё не ждём
  return {
    rows,
    by: new Map(rows.map(x => [x.s.id, x])),
    miss: rows.filter(x => x.v === null),
    diff: rows.filter(x => x.v !== null && /^\d$/.test(x.v) && x.want !== null && +x.v !== x.want),
    all: rows.length,
  };
}

const FINAL_MARK_WORDS = {
  q: ["четвертная", "Четвертные", "четвертной"],
  h: ["полугодовая", "Полугодовые", "полугодовой"],
  t: ["триместровая", "Триместровые", "триместровой"],
  m: ["отметка за модуль", "Отметки за модуль", "отметки за модуль"],
};

const finalMarkWords = l => FINAL_MARK_WORDS[currentPeriod(l).type] || FINAL_MARK_WORDS.q;

/** У кого отметка за период не сходится со средним. */
const finalsMismatchText = diff =>
  diff.length > 3
    ? `Не сходится со средним у ${diff.length}: в списке ниже они жёлтые.`
    : `Проверь: ${diff.map(x => `${x.s.name}, средний ${formatAverage(x.avg)}, стоит ${x.v}`).join("; ")}.`;

const FINAL_CODE_NAMES = { АЗ: "Академическая задолженность", НПА: "Непрохождение промежуточной аттестации" };

/** Итог не цифрой, коротко для столбца. В МЭШ бывают: зачёт, незачёт, АЗ, без отметки, непрохождение аттестации. */
const shortFinalCode = v =>
  /^незач/i.test(v)
    ? "нзч"
    : /^зач/i.test(v)
      ? "зч"
      : /^без отм/i.test(v)
        ? "б/о"
        : /^непрох/i.test(v)
          ? "нпа"
          : v === "иной итог"
            ? "иной"
            : v.toLowerCase();

/** Итог не цифрой: АЗ, зачёт и другие. */
const isFinalCode = v => !!v && /[а-яa-z]/i.test(v);

const finalCodeOf = sid => {
  const l = lessonById(state.selectedLessonId);
  const v = l && excludedReason(l, sid);
  return v && v !== "не считаю" ? v : null;
};

/** Не считать ученика в этом периоде (или снова считать). */
const setExcluded = (l, sid, v) => {
  const o = settings.get();
  const k = skipKey(l, sid);
  o.skip = o.skip || {};
  if (v) {
    o.skip[k] = 1;
  } else {
    delete o.skip[k];
    delete o.skip[oldSkipKey(l, sid)];
  }
  settings.set(o);
  render();
};

// ===== src/page/quarter/set-final-marks.js =====
/**
 * «Четвертные»: у каждого ученика список, в нём предложенный или уже стоящий итог, а отправляет всё одна кнопка.
 *
 * Предлагаем по среднему и только тем, у кого хватает отметок. Ниже тройки — аз или 2, как выбрано в настройках.
 * НПА и незачёт не предлагаем никогда: это решает учитель.
 * Виды записей взяты из запросов настоящего МЭШ. Первую запись каждого вида проверяем по журналу и продолжаем,
 * только если она там появилась.
 */

/** Что можно поставить: [значение, подпись в списке, на кнопке]. */
const NUMBER_FINALS = ["5", "4", "3"].map(v => [v, v, v]);
const PASS_FINALS = [
  ["зачёт", "зачёт", "зч"],
  ["незачёт", "незачёт", "нзч"],
];
const OTHER_FINALS = [
  ["АЗ", "аз: академическая задолженность", "аз"],
  ["НПА", "нпа: непрохождение аттестации", "нпа"],
  ["без отметки", "без отметки", "б/о"],
];

const LOW_MARK = ["2", "2", "2"];

/** Что ставят в школе, если средний не дотянул до тройки: "АЗ" или "2". Двойка есть в выборе только во втором случае. */
const lowFinal = () => (settings.get().lowFinal === "2" ? "2" : "АЗ");

/** Итог, который выходит по среднему, словом для учителя. */
const wantedFinal = want => (want === 2 ? lowFinal() : String(want));

/** Чем итог не цифрой отличается от обычного в записи МЭШ. */
const FINAL_FIELDS = {
  зачёт: { value: 1, grade_system_type: "approve" },
  незачёт: { value: null, grade_system_type: "approve" },
  АЗ: { value: null, academic_debt: true },
  НПА: { value: null, attested: false, is_good_reason: true },
  "без отметки": { value: null, no_mark: true },
};

const CLOSING_DAYS = 21; // за сколько дней до конца периода показывать «Четвертные» и «Умения»

const periodKey = l => {
  const p = currentPeriod(l);
  return `${l.groupId}|${core.schoolYearOf(p.from)}${p.type}${p.n + 1}`;
};

/** В этом классе итог — зачёт. Отмечено в настройках, а если нет — видно по уже стоящим. */
function isPassClass(l) {
  const chosen = (settings.get().passFinals || {})[l.groupId];
  return chosen !== undefined
    ? !!chosen
    : (rosters[l.groupId] || []).some(s => /^(не)?зачёт$/.test(finalMarkOf(l, s.id) || ""));
}

/**
 * Итоги класса по ученикам или null, если ещё не посчитано.
 * stands — стоит в МЭШ, choice — что выбрано ("" — ничего), why — почему сама не предлагаю,
 * action — что сделаем: "add", "change", "remove" или null.
 */
function finalRows(l) {
  const counts = countsOf(l);
  if (!counts || !counts.by || finalsUnavailable) {
    return null;
  }
  const min = minimumOf(l);
  const pass = isPassClass(l);
  const chosen = (state.finalsChoice || {})[periodKey(l)] || {};
  return (rosters[l.groupId] || []).map(s => {
    const q = counts.by[s.id] || { n: 0, w: 0, sum: 0 };
    const want = suggestFinalMark(q);
    const record = finalRecordOf(l, s.id);
    const stands = record ? record.v : null;
    const point = pointsOf(l, s.id)[0];
    const why = stands
      ? null
      : excludedReason(l, s.id)
        ? "отмечено «Не считать»"
        : point
          ? `точка до ${shortDay(point.until)}`
          : want === null
            ? "нет отметок"
            : min && q.n < min
              ? `отметок ${q.n}/${min}`
              : pass && want < 3
                ? "средний ниже тройки"
                : null;
    const offer = stands || (why ? "" : pass ? "зачёт" : wantedFinal(want));
    const own = chosen[s.id];
    // выбор помнит, что стояло: итог успели поменять в МЭШ — он больше не действует
    const choice = own && own.was === stands ? own.v : offer;
    const action =
      !choice || choice === "skip"
        ? null
        : !stands
          ? "add"
          : choice === "remove"
            ? "remove"
            : choice === stands
              ? null
              : "change";
    return { s, n: q.n, avg: q.w ? q.sum / q.w : null, want, record, stands, why, choice, action };
  });
}

function chooseFinal(l, x, v) {
  const all = (state.finalsChoice = state.finalsChoice || {});
  (all[periodKey(l)] = all[periodKey(l)] || {})[x.s.id] = { v, was: x.stands };
  state.finalsConfirm = null;
  render();
}

/**
 * Номер периода аттестации. Сначала смотрим, какой стоит у одноклассников, потом ищем период с такими же датами.
 * null — подходящего нет или их несколько: угадывать нельзя.
 */
function attestationPeriodId(l) {
  const p = currentPeriod(l);
  const near = (a, b) => a >= shiftDay(b, -14) && a <= shiftDay(b, 14);
  const sameDates = id => {
    const a = attestationPeriods[id];
    return !!a && near(a.from, p.from) && near(a.to, p.to);
  };
  const endsInside = id => {
    const a = attestationPeriods[id];
    return !!a && a.to >= p.from && a.to <= shiftDay(p.to, 7);
  };
  const pupils = new Set((rosters[l.groupId] || []).map(s => String(s.id)));
  const used = [...finalMarks.values()].filter(f => !f.del && f.pid && pupils.has(f.sid)).map(f => String(f.pid));
  const options = [used.filter(sameDates), used.filter(endsInside), Object.keys(attestationPeriods).filter(sameDates)];
  const ids = [...new Set(options.find(x => x.length) || [])];
  return ids.length === 1 ? +ids[0] : null;
}

/** Обычная отметка 2–5. Зачёт, АЗ и «без отметки» за образец не берём: их признаки попали бы в чужую четвертную. */
const isPlainMark = body =>
  !!body &&
  typeof body === "object" &&
  /^[2-5]$/.test(String(body.value)) &&
  body.attested !== false &&
  !body.academic_debt &&
  !body.no_mark &&
  (!body.grade_system_type || body.grade_system_type === "five");

/** Новая обычная отметка. Если МЭШ при нас уже ставил такую, повторяем её вид. */
function plainFinalBody(l, pupil, value, periodId) {
  const fields = { student_profile_id: pupil.id, subject_id: l.subjectId, attestation_period_id: periodId, value };
  const sample = (settings.get().finSample || []).filter(x => x.method === "POST" && isPlainMark(x.body)).pop();
  if (sample) {
    const body = { ...sample.body, ...fields };
    if (typeof sample.body.value === "string") {
      body.value = String(value);
    }
    for (const [k, v] of Object.entries(body)) {
      if (v === "<ученик>") {
        body[k] = /person/.test(k) ? pupil.personId : pupil.id;
      }
    }
    return body;
  }
  return {
    ...fields,
    academic_year_id: +academicYearId(),
    grade_system_type: "five",
    attested: true,
    academic_debt: false,
    no_mark: false,
    is_year_mark: false,
    year_mark: false,
    comment: "",
  };
}

/** Тело запроса. id — номер записи, если меняем стоящую. */
function finalMarkBody(l, pupil, choice, periodId, id) {
  const special = FINAL_FIELDS[choice];
  if (!special && !id) {
    return plainFinalBody(l, pupil, +choice, periodId);
  }
  return {
    ...(id && { id }),
    comment: "",
    subject_id: l.subjectId,
    student_profile_id: pupil.id,
    academic_year_id: +academicYearId(),
    is_year_mark: false,
    year_mark: false,
    attested: true,
    eliminated: false,
    is_good_reason: false,
    module_id: null,
    attestation_period_id: periodId,
    academic_debt: false,
    no_mark: false,
    period_id: null,
    mark_type: null,
    grade_system_type: special ? null : "five",
    ...(special || { value: +choice }),
  };
}

/** Прочитать отметки за период заново. */
async function reloadFinalMarks(l) {
  delete finalsLoadedAt[l.groupId + "|" + l.subjectId];
  delete finalsLoadedAt["s|" + l.subjectId];
  await loadFinalMarks(l);
}

const sendFinal = (l, x, periodId) => {
  const url = CORE_API + "/final_marks";
  if (x.action === "add") {
    return api("POST", url, { body: finalMarkBody(l, x.s, x.choice, periodId) });
  }
  const { id, pid } = x.record;
  return x.action === "remove"
    ? api("DELETE", `${url}/${id}`)
    : api("PUT", `${url}/${id}`, { body: finalMarkBody(l, x.s, x.choice, pid || periodId, id) });
};

/** Отправить итоги. Первая запись каждого вида и любая с отказом сверяются с журналом сразу, остальные — в конце. */
async function sendFinals(l) {
  const todo = (finalRows(l) || []).filter(x => x.action);
  if (state.busy || !todo.length) {
    return;
  }
  const periodId = attestationPeriodId(l);
  const [one, , of] = finalMarkWords(l);
  if (!periodId && todo.some(x => x.action === "add")) {
    state.finalsConfirm = null;
    state.message = {
      bad: 1,
      t: `Не поняла, к какому периоду МЭШ отнести отметки. Поставь в МЭШ одну ${one.replace(/ая$/, "ую")} сама, дальше справлюсь.`,
    };
    return render();
  }
  state.busy = true;
  state.message = null;
  state.closingOpen = l.groupId; // последний итог встал — карточки не сворачиваем, список не прыгает
  const isDone = x => finalMarkOf(l, x.s.id) === (x.action === "remove" ? null : x.choice);
  const reread = async () => {
    await reloadFinalMarks(l);
    return true;
  };
  const checked = new Set();
  let problem = null;
  try {
    for (const [k, x] of todo.entries()) {
      state.progressText = `Отправляю ${k + 1} из ${todo.length}…`;
      render();
      let refusal = null;
      try {
        await sendFinal(l, x, periodId);
      } catch (e) {
        refusal = e;
      }
      const kind = x.action + (FINAL_FIELDS[x.choice] ? x.choice : "");
      if (!checked.has(kind) || refusal) {
        checked.add(kind);
        await readBack("final", reread, () => isDone(x), refusal);
        if (!isDone(x)) {
          problem = `${x.s.name}: ${refusal ? refusal.message : "в журнале итог не изменился"}`;
          break;
        }
      }
    }
    await readBack("finals", reread, () => problem || todo.every(isDone));
  } catch (e) {
    problem = problem || "не смогла проверить журнал: " + e.message;
  }
  const done = todo.filter(isDone);
  state.busy = false;
  state.progressText = state.finalsConfirm = null;
  done.forEach(x => delete ((state.finalsChoice || {})[periodKey(l)] || {})[x.s.id]);
  const o = settings.get();
  o.finSet = {
    day: today(),
    asked: todo.length,
    done: done.length,
    kinds: [...checked],
    problem: problem && problem.replace(/^[^:]*: /, ""),
  };
  settings.set(o);
  const onlyNew = todo.every(x => x.action === "add");
  const locked = areFinalsLocked(problem);
  locked && rememberLocked(l, true);
  const className = (core.classOf(l.group) || l.group).toUpperCase();
  state.message =
    done.length === todo.length
      ? { t: `✓ ${onlyNew ? `Поставила ${of.replace(/ой$/, "ых")}` : "Итоги сохранены"}: ${done.length}`, reload: 1 }
      : {
          bad: 1,
          diag: !locked,
          reload: done.length > 0,
          t:
            (locked && !done.length ? "" : `В журнале: ${done.length} из ${todo.length}. `) +
            (locked
              ? `Итоги ${className} зафиксированы, МЭШ не даёт их менять. Спроси у завуча.`
              : problem
                ? `Остановилась: ${problem}.`
                : "Посмотри в МЭШ, у кого нет."),
        };
  render();
}

/** Список с итогом у одного ученика. */
function finalSelect(l, x) {
  if (x.stands === "иной итог") {
    return el("b", { className: "itg code", title: "Такой вид итога я не знаю, поменяй его в МЭШ" }, "иной");
  }
  const rows = isPassClass(l)
    ? [PASS_FINALS]
    : [lowFinal() === "2" ? [...NUMBER_FINALS, LOW_MARK] : NUMBER_FINALS, OTHER_FINALS];
  // стоит то, чего в этом классе обычно не ставят: показываем, чтобы было видно, что сейчас в журнале
  if (x.stands && !rows.flat().some(([v]) => v === x.stands)) {
    rows.push([[x.stands, x.stands.toLowerCase(), shortFinalCode(x.stands)]]);
  }
  rows.push([[x.stands ? "remove" : x.why ? "" : "skip", "не выставлен", "—"]]);
  const list = selectBox(
    rows.flat(),
    x.choice,
    v => chooseFinal(l, x, v),
    `Итог: ${x.s.name}`,
    undefined,
    rows.map(row => row.length),
  );
  const mismatch = !x.action && /^\d$/.test(x.stands || "") && x.want !== null && +x.stands !== x.want;
  list.classList.add("fin");
  if (x.action) {
    list.classList.add("offer");
  } else if (x.stands) {
    list.classList.add(mismatch ? "bad" : "stands");
  }
  list.title = x.action
    ? x.stands
      ? `Стоит ${x.stands}. ${x.choice === "remove" ? "Уберу" : "Поменяю"}, когда нажмёшь «Сохранить в МЭШ»`
      : "Предлагаю. В МЭШ ещё не стоит"
    : mismatch
      ? `Стоит ${x.stands}, а по среднему выходит ${wantedFinal(x.want).toLowerCase()}`
      : x.stands
        ? `Стоит в МЭШ: ${x.stands}`
        : x.why || "Не ставлю";
  return list;
}

/** Вопрос перед отправкой: «Точно поставить 23?», а если разное — «Новых 20, исправить 2, убрать 1?». */
function sureText(todo) {
  const count = action => todo.filter(x => x.action === action).length;
  const kinds = [
    ["Новых", "поставить", count("add")],
    ["исправить", "исправить", count("change")],
    ["убрать", "убрать", count("remove")],
  ].filter(([, , n]) => n);
  const low = todo.filter(x => x.action === "add" && x.choice === lowFinal()).length;
  if (kinds.length === 1 && low && low < todo.length) {
    return `Поставить ${todo.length}, из них ${lowFinal().toLowerCase()}: ${low}?`;
  }
  if (kinds.length === 1) {
    return `Точно ${kinds[0][1]} ${kinds[0][2]}?`;
  }
  const text = kinds.map(([many, , n]) => `${many} ${n}`).join(", ") + "?";
  return text[0].toUpperCase() + text.slice(1);
}

let finalsConfirmTimer = null;

/** Первое нажатие только спрашивает. Передумала и ушла: через несколько секунд кнопка снова обычная. */
function askToConfirm(groupId) {
  clearTimeout(finalsConfirmTimer);
  state.finalsConfirm = groupId;
  finalsConfirmTimer = setTimeout(() => {
    if (state.finalsConfirm === groupId && !state.busy) {
      state.finalsConfirm = null;
      render();
    }
  }, 8000);
  render();
}

/** Кнопка отправки. Есть всегда: появись она по нажатию, список бы сдвинулся. */
function finalsBar(l, rows) {
  if (isLockedClass(l)) {
    return lockedBar(l);
  }
  const todo = rows.filter(x => x.action);
  const fixes = todo.filter(x => x.action !== "add").length;
  const n = todo.length;
  const sure = state.finalsConfirm === l.groupId;
  const text = state.busy
    ? state.progressText || "Отправляю…"
    : !n
      ? rows.every(x => x.stands)
        ? "Итоги стоят у всех"
        : "Выбери, что поставить"
      : sure
        ? sureText(todo)
        : fixes
          ? `Сохранить в МЭШ: ${n}`
          : `Поставить в МЭШ: ${n}`;
  return el(
    "div",
    { className: "row bar" },
    el(
      "button",
      {
        className: "go" + (sure ? " sure" : ""),
        disabled: state.busy || !n,
        onclick: () => {
          sure ? sendFinals(l) : askToConfirm(l.groupId);
        },
      },
      text,
    ),
  );
}

/** У кого средний не дотянул до тройки. От выбора в списке строка не зависит, иначе список бы прыгал. */
function lowNote(l, rows) {
  const low = isPassClass(l) ? [] : rows.filter(x => !x.stands && !x.why && x.want === 2);
  const names = low.map(x => `${shortName(x.s.name)} (${formatAverage(x.avg)})`);
  return (
    low.length > 0 &&
    el(
      "div",
      { className: "msg warn" },
      `Средний ниже ${averageAsText(2 + roundingThreshold())}, предлагаю ${lowFinal().toLowerCase()}: ` +
        (low.length > 4 ? `${low.length} уч.` : names.join(", ")),
    )
  );
}

/** Кому ничего не предложила и почему. О нехватке отметок сказано над списком. До трёх — поимённо. */
function undecidedNote(rows, low) {
  const left = rows.filter(x => !x.stands && x.choice === "" && x.why && !low.some(y => y.s.id === x.s.id));
  if (!left.length) {
    return null;
  }
  const kinds = new Map();
  left.forEach(x => kinds.set(x.why, (kinds.get(x.why) || 0) + 1));
  return el(
    "div",
    { className: "s" },
    "Реши сама: " +
      (left.length <= 3
        ? left.map(x => `${shortName(x.s.name)} (${x.why})`).join(", ")
        : [...kinds].map(([kind, n]) => `${kind} у ${n}`).join(", ")) +
      ".",
  );
}

// ===== src/page/quarter/locked-finals.js =====
/**
 * Замочек: МЭШ закрыл итоги класса от правок. Узнаём двумя путями: он отказал при записи («графа зафиксирована»)
 * или сам сообщил об этом (class_units/attestation_fixation). Отказ помним в settings.lockedFinals = [ключ периода],
 * потому что сам МЭШ при нём бывает отвечает fixed: false.
 */

const fixedClasses = new Map(); // класс МЭШ → true/false, как он ответил

/** МЭШ отказал, потому что итоги класса закрыли от правок. */
const areFinalsLocked = text => /зафиксирован/i.test(text || "");

/** Ответ МЭШ о фиксации: список или одна запись. */
function learnFixation(d) {
  for (const x of asList(d).concat(d && !Array.isArray(d) ? [d] : [])) {
    if (x && x.class_unit_id && typeof x.fixed === "boolean") {
      fixedClasses.set(String(x.class_unit_id), x.fixed);
    }
  }
}

const isRefusalKnown = l => (settings.get().lockedFinals || []).includes(periodKey(l));

/** Итоги этого периода менять нельзя. В прошлых периодах верим только отказу: ответ МЭШ — о текущем. */
const isLockedClass = l =>
  isRefusalKnown(l) || (!isOtherPeriod(l) && fixedClasses.get(String((l.raw || {}).class_unit_id)) === true);

/** Запомнить отказ или забыть его, если правки снова разрешили. */
function rememberLocked(l, isLocked) {
  const o = settings.get();
  const rest = (o.lockedFinals || []).filter(key => key !== periodKey(l));
  o.lockedFinals = (isLocked ? [...rest, periodKey(l)] : rest).slice(-60);
  settings.set(o);
  if (!isLocked) {
    fixedClasses.delete(String((l.raw || {}).class_unit_id));
  }
}

/** Строка вместо кнопки отправки. */
const lockedBar = l =>
  el(
    "div",
    { className: "row bar locked" },
    icon("lock"),
    el("span", { style: "flex:1" }, "Итоги зафиксированы. Спроси у завуча"),
    el(
      "button",
      {
        className: "link",
        title: "Если завуч снова открыл итоги",
        onclick: () => {
          rememberLocked(l, false);
          state.message = { t: "Можно менять. Если МЭШ снова откажет, замочек вернётся." };
          render();
        },
      },
      "Уже открыли",
    ),
  );

// ===== src/page/quarter/closing.js =====
/**
 * Конец четверти: две равные карточки над списком, «Четвертные» и «Умения». Работают как переключатель: ученики на месте,
 * меняются только столбцы. В остальное время карточек нет, под списком строка «Четвертные и умения».
 */

/** Сколько анкет осталось: по прочитанным, а если их не открывали — как запомнили в прошлый раз. null — не знаю. */
function surveysLeft(l) {
  const data = surveysOf(l);
  if (data && !data.loading && !data.error && data.questions) {
    const left = (rosters[l.groupId] || []).filter(p => p.personId && surveyStatus(data, p) !== "full").length;
    const o = settings.get();
    if ((o.udLeft || {})[l.groupId] !== `${periodKey(l)}|${left}`) {
      o.udLeft = { ...o.udLeft, [l.groupId]: `${periodKey(l)}|${left}` };
      settings.set(o);
    }
    return left;
  }
  const kept = (settings.get().udLeft || {})[l.groupId] || "";
  return kept.startsWith(periodKey(l) + "|") ? +kept.split("|").pop() : null;
}

/** Пора ли показывать карточки: скоро конец, итоги уже ставят или учитель открыл сам. */
const isClosingTime = (l, rows) =>
  state.closingOpen === l.groupId ||
  state.surveyOpen === l.groupId ||
  viewedDay() >= shiftDay(currentPeriod(l).to, -CLOSING_DAYS) ||
  rows.some(x => x.stands);

/** Всё ли сделано за период: итоги у всех и анкеты заполнены. */
const isPeriodClosed = (l, rows) => rows.length > 0 && rows.every(x => x.stands) && surveysLeft(l) === 0;

function closingTabs(l, rows) {
  const left = rows.filter(x => !x.stands).length;
  const locked = isLockedClass(l);
  const blank = surveysLeft(l);
  const surveyOn = state.surveyOpen === l.groupId;
  const tab = (name, on, done, text, open, sign) =>
    el(
      "button",
      {
        className: "end" + (on ? " on" : done ? " ok" : ""),
        "aria-pressed": String(on),
        "aria-label": `${name}: ${text}`,
        disabled: state.busy,
        onclick: () => {
          if (!on) {
            state.finalsConfirm = state.surveyEdit = state.presetEditing = null;
            open();
          }
        },
      },
      el("b", {}, name, sign && [" ", icon(sign)]),
      el("span", {}, done ? `✓ ${text}` : text),
    );
  return el(
    "div",
    { className: "ends", role: "group", "aria-label": "Конец периода" },
    tab(
      finalMarkWords(l)[1], // «Четвертные», «Полугодовые» или «Триместровые»
      !surveyOn,
      !left,
      locked ? "зафиксированы" : left ? `осталось ${left}` : "стоят у всех",
      () => {
        state.surveyOpen = null;
        state.closingOpen = l.groupId;
        render();
      },
      locked && "lock",
    ),
    tab(
      "Умения",
      surveyOn,
      blank === 0,
      blank === 0 ? "заполнены" : blank ? `осталось ${blank}` : "заполнить анкеты",
      () => {
        state.surveyOpen = l.groupId;
        loadSurveys(l);
      },
    ),
  );
}

/** Строка, которая открывает карточки: под списком в обычный день и над ним, когда всё закрыто. */
const closingLink = (l, text, done = false) =>
  el(
    "button",
    {
      className: "endlink" + (done ? " ok" : ""),
      onclick: () => {
        state.closingOpen = l.groupId;
        render();
      },
    },
    el("span", {}, text),
    "▾",
  );

// ===== src/page/quarter/counts.js =====
/**
 * Сколько отметок у ученика за период и какой минимум нужен. Список «моих классов».
 */

/**
 * Группа → период → { at, by: ученик → { n, sum, w, moved }, movedUnknown } либо { at, err }.
 * moved — отметки из них, поставленные в другой группе до перевода.
 * Читать только через countsOf: открыт день из другой четверти, и средние у класса другие. Сравнить их с итогами
 * этой четверти или предложить по ним итог нельзя.
 */
const markCounts = {};

const countsKey = l => {
  const p = currentPeriod(l);
  return p.from + p.to;
};

/** Подсчёт за период, в который попадает открытый день; undefined — за этот период ещё не считали. */
const countsOf = l => (markCounts[l.groupId] || {})[countsKey(l)];

const saveCounts = (l, key, counts) => {
  markCounts[l.groupId] = { ...markCounts[l.groupId], [key]: { ...counts, at: Date.now() } };
};

const countsAsked = new Set();

/** Класс на экране, а за этот период не считали: считаем. */
function ensureCounts(l) {
  const id = l.groupId + "|" + countsKey(l);
  if (!countsOf(l) && !countsAsked.has(id)) {
    countsAsked.add(id);
    setTimeout(() => loadMarkCount(l).finally(() => countsAsked.delete(id)), 0);
  }
}

/** Чем кончился поиск отметок из прежних групп: { asked, got, added } или { err }. Для отчёта. */
let movedMarksNote = null;

/** Отметки за период: { group_ids } — всей группы, { student_profile_ids } — учеников, в какой бы группе их ни поставили. */
async function readPeriodMarks(l, p, whose) {
  const all = [];
  for (let page = 1; page < 20; page++) {
    const d = asList(
      await api("GET", CORE_API + "/marks", {
        q: {
          ...whose,
          subject_id: l.subjectId,
          ...(l.raw.class_level ? { class_level_id: l.raw.class_level } : {}),
          lesson_date_from: toRuDate(p.from),
          lesson_date_to: toRuDate(p.to),
          with_non_numeric_entries: true,
          per_page: 300,
          page,
        },
      }),
    );
    all.push(...d);
    if (d.length < 300) {
      break;
    }
  }
  return all;
}

/**
 * Отметки, которые ученики получили по этому предмету в другой группе до перевода. МЭШ учитывает их в среднем
 * и показывает по «глазику» у фамилии. null — узнать не удалось.
 */
async function readMovedMarks(l, p, own) {
  const pupils = new Set((rosters[l.groupId] || []).map(s => String(s.id)));
  if (!pupils.size) {
    return [];
  }
  try {
    const all = await readPeriodMarks(l, p, { student_profile_ids: [...pupils].join(",") });
    const known = new Set(own.map(m => String(m.id)));
    const added = all.filter(
      m =>
        !known.has(String(m.id)) &&
        pupils.has(String(m.student_profile_id)) &&
        (!m.subject_id || String(m.subject_id) === String(l.subjectId)),
    );
    movedMarksNote = { asked: pupils.size, got: all.length, added: added.length };
    // отметка своей группы, которой нет в её же списке: МЭШ не послушался отбора по датам, верить ответу нельзя
    if (added.some(m => String(m.group_id || "") === String(l.groupId))) {
      movedMarksNote.err = "лишние отметки своей группы";
      return null;
    }
    return added;
  } catch (e) {
    movedMarksNote = { asked: pupils.size, err: e.message, status: e.status || null };
    return null;
  }
}

/** Посчитать отметки группы за период, не чаще раза в 5 минут. */
async function loadMarkCount(l, force) {
  if (!l) {
    return;
  }
  try {
    await loadPeriods(l);
  } catch {}
  await loadAttestation(l);
  // отметки за период читаем одновременно с отметками, но показываем вместе
  const finals = loadFinalMarks(l).catch(() => {});
  const p = currentPeriod(l);
  const key = p.from + p.to;
  const c = (markCounts[l.groupId] || {})[key];
  if (c && !force && Date.now() - c.at < 300000) {
    await finals;
    return render();
  }
  try {
    const by = {};
    const points = [];
    const count = (m, moved) => {
      if (m.deleted_by != null || !/^[2-5]$/.test(String(m.name))) {
        return;
      }
      if (pointUntil(m)) {
        !moved && points.push(m); // срок ещё не прошёл: это не отметка
        return;
      }
      const q = (by[m.student_profile_id] = by[m.student_profile_id] || { n: 0, w: 0, sum: 0, moved: [] });
      const w = m.weight || 1;
      q.n++;
      q.w += w;
      q.sum += w * +m.name;
      moved && q.moved.push(String(m.name));
    };
    const own = await readPeriodMarks(l, p, { group_ids: l.groupId });
    own.forEach(m => count(m));
    if (!rosters[l.groupId]) {
      rosters[l.groupId] = await loadRoster(l.groupId);
    }
    const moved = await readMovedMarks(l, p, own);
    (moved || []).forEach(m => count(m, true));
    await finals;
    learnAttestationFromFinals(l);
    if (countsKey(l) !== key) {
      return loadMarkCount(l, force); // по стоящим итогам узнали настоящие даты периода: считаем за них
    }
    saveCounts(l, key, { by, movedUnknown: !moved });
    rememberPoints(
      l.groupId,
      points.map(m => toPoint(m, l)),
    );
  } catch (e) {
    saveCounts(l, key, { err: e.message });
  }
  render();
}

let recountTimer = null;

/** Пересчитать выбранный класс после записи. */
const recountSoon = () => {
  clearTimeout(recountTimer);
  recountTimer = setTimeout(() => loadMarkCount(lessonById(state.selectedLessonId), true), 1200);
};

/** Сколько отметок нужно классу. */
const minimumOf = l => {
  const o = (settings.get().mins || {})[l.groupId];
  return o !== undefined ? o : minimumGoal(l).n;
};

/** Записать минимумы: { группа: число }. Одно и то же число видно в карточке класса и в настройках. */
const writeMinimums = values => {
  const o = settings.get();
  o.mins = o.mins || {};
  for (const [groupId, v] of Object.entries(values)) {
    o.mins[groupId] = Math.max(0, Math.min(99, parseInt(v) || 0));
  }
  settings.set(o);
};

const setMinimum = (l, v) => {
  writeMinimums({ [l.groupId]: v });
  render();
};

// Все мои классы: группы, у которых был урок за последние четыре недели
async function loadMyClasses(force, quiet) {
  if (state.myClassesLoading || (Array.isArray(state.myClasses) && !force)) {
    return;
  }
  state.myClassesLoading = true;
  if (!Array.isArray(state.myClasses)) {
    state.myClasses = "wait";
  }
  render(); // пока пересчитываю, прежний список на месте
  try {
    const to = today();
    const by = new Map();
    for (const i of await loadSchedule({ teacher_id: authHeaders["profile-id"], from: shiftDay(to, -28), to })) {
      if (!i.group_id || isSubstitution(i) || dayOfItem(i) > to) {
        continue;
      }
      const o = by.get(i.group_id);
      if (!o || dayOfItem(i) >= o.day) {
        by.set(i.group_id, {
          id: i.id,
          day: dayOfItem(i),
          groupId: i.group_id,
          group: i.group_name || "?",
          subjectId: i.subject_id,
          subject: i.subject_name || "",
          raw: i,
        });
      }
    }
    const ls = [...by.values()];
    // Список показываем сразу, считаем потом: сначала класс на экране, за ним остальные
    state.myClasses = ls;
    state.myClassesFailed = false;
    noteLoadTime("classes");
    render();
    const left = [...ls];
    const count = async l => {
      try {
        if (!rosters[l.groupId]) {
          rosters[l.groupId] = await loadRoster(l.groupId);
          render();
        }
        await loadMarkCount(l, force);
      } catch (e) {
        l.err = e.message;
      }
    };
    const takeNext = () => {
      const shown = state.quarterShowAll ? null : quarterClass();
      const k = shown ? left.findIndex(x => x.groupId === shown.groupId) : -1;
      return left.splice(Math.max(k, 0), 1)[0];
    };
    if (left.length) {
      await count(takeNext());
      noteLoadTime("first_class");
    }
    await Promise.all(
      [1, 2, 3, 4].map(async () => {
        while (left.length) {
          if (state.loading) {
            await sleep(300); // учитель открывает день: уступаем ему очередь
            continue;
          }
          await count(takeNext());
        }
      }),
    );
    noteLoadTime("all_classes");
  } catch (e) {
    state.myClassesFailed = true;
    if (!Array.isArray(state.myClasses)) {
      state.myClasses = null;
    }
    if (!quiet) {
      state.message = { bad: 1, t: "Не собрала список классов: " + e.message };
    }
  }
  state.myClassesLoading = false;
  render();
}

let classListAskedAt = 0;
let emptyListChecks = 0;

/** Список пуст: сразу после F5 МЭШ, бывает, отвечает пустым расписанием. Переспрашиваем трижды, потом верим. */
const isClassListDoubtful = () => Array.isArray(state.myClasses) && !state.myClasses.length && emptyListChecks < 3;

/** «Итоги» открыта, а списка классов нет (после F5 или сбоя): загружаем, при сбое не чаще раза в 30 секунд. */
function ensureMyClasses() {
  if (
    state.tab !== "per" ||
    !isPanelWanted() ||
    state.myClassesLoading ||
    (state.myClasses && !isClassListDoubtful()) ||
    !isLoggedIn() ||
    sessionEnded ||
    Date.now() - classListAskedAt < (isClassListDoubtful() ? 4000 : 30000)
  ) {
    return;
  }
  classListAskedAt = Date.now();
  const again = isClassListDoubtful();
  emptyListChecks += +again;
  loadMyClasses(again).then(() => state.tab === "per" && !state.quarterShowAll && loadQuarterClass(quarterClass()));
}

/** Почему списка классов не видно. «Не нашла» говорим, только когда МЭШ точно ответил, что уроков нет. */
function classListNote() {
  const waiting = state.myClassesLoading || isClassListDoubtful() || (!state.myClasses && !state.myClassesFailed);
  if (waiting) {
    return el("div", { className: "s" }, "Собираю твои классы…");
  }
  return el(
    "div",
    { className: "row lh" },
    el(
      "span",
      { className: "s", style: "flex:1" },
      state.myClasses ? "За последние четыре недели твоих уроков не нашла." : "Список классов не загрузился.",
    ),
    el(
      "button",
      { onclick: () => loadMyClasses(true).then(() => !state.quarterShowAll && loadQuarterClass(quarterClass())) },
      "Проверить ещё раз",
    ),
  );
}

// Классы по порядку: 7-И, 9-М, 10-И…, внутри класса по предмету
const compareClasses = (a, b) =>
  (core.classOf(a.group) || a.group).localeCompare(core.classOf(b.group) || b.group, "ru", { numeric: true }) ||
  a.subject.localeCompare(b.subject, "ru") ||
  a.group.localeCompare(b.group, "ru", { numeric: true });

const quarterClasses = () => {
  const a = Array.isArray(state.myClasses) ? [...state.myClasses] : [];
  const L = lessonById(state.selectedLessonId);
  if (L && !a.some(x => x.groupId === L.groupId)) {
    a.push(L);
  }
  return a.sort(compareClasses);
};

/**
 * Класс из списка, чей журнал открыт в МЭШ. Адресу верим только сразу после загрузки страницы, пока МЭШ ещё не
 * нарисовал название: при смене класса адрес может остаться прежним.
 */
const meshClassIn = list => {
  const name = meshClass || (meshClassSeen ? null : journalTitle());
  if (name) {
    return list.find(x => tidy(x.group) === name) || null;
  }
  const inUrl = meshClassSeen ? [] : location.pathname.split("/");
  return list.find(x => inUrl.includes(String(x.groupId))) || null;
};

/** В МЭШ открыт журнал какого-то класса, пусть его название ещё и не нарисовано. */
const isJournalOpen = () =>
  !!meshClass || (!meshClassSeen && (/\/journal\//.test(location.pathname) || !!journalTitle()));

// Какой класс показывать в «Итогах»: выбранный, иначе открытый в МЭШ, иначе класс текущего урока.
// null — пока не знаем: лучше подождать, чем мелькнуть чужим классом
const quarterClass = () => {
  const a = quarterClasses();
  const L = lessonById(state.selectedLessonId);
  const sure = a.find(x => x.groupId === state.quarterGroupId) || meshClassIn(a);
  const listPending = !Array.isArray(state.myClasses) && !state.myClassesFailed;
  if (!sure && listPending && (state.quarterGroupId || isJournalOpen())) {
    return null;
  }
  return sure || (L && a.find(x => x.groupId === L.groupId)) || a[0] || null;
};

/** Показать класс в «Итогах» и открыть его журнал. */
function openQuarterClass(gid) {
  state.quarterGroupId = gid;
  state.quarterShowAll = false;
  state.closingOpen = state.surveyOpen = state.finalsConfirm = state.message = null;
  const l = quarterClass();
  render();
  ui.box.querySelector(".bd").scrollTop = 0;
  loadQuarterClass(l);
  openJournal(l);
}

/** Догрузить класс для «Итогов». */
async function loadQuarterClass(l) {
  if (!l) {
    return;
  }
  try {
    if (!rosters[l.groupId]) {
      rosters[l.groupId] = await loadRoster(l.groupId);
    }
  } catch (e) {
    saveCounts(l, countsKey(l), { err: e.message });
    return render();
  }
  loadMarkCount(l);
}

// ===== src/page/quarter/year-classes.js =====
/**
 * Все классы учителя за учебный год: и те, где уроков давно не было, и те, где они ещё впереди.
 * Нужны для минимумов. Расписание года большое, поэтому читаем его частями и помним неделю:
 * settings.classes = { year, day, list: [{ groupId, group, subjectId, subject, periodsId }] }.
 */

const YEAR_PARTS = [
  ["09-01", "10-31"],
  ["11-01", "12-31"],
  ["01-01", "02-28"],
  ["03-01", "04-30"],
  ["05-01", "06-30"],
];

const YEAR_CLASSES_DAYS = 7;

const savedYearClasses = () => {
  const saved = settings.get().classes;
  return saved && saved.year === core.schoolYearOf(today()) ? saved : null;
};

/** Все известные классы по порядку. Свежие сведения важнее запомненных. */
function allMyClasses() {
  const by = new Map();
  for (const x of (savedYearClasses() || { list: [] }).list) {
    by.set(x.groupId, { ...x, raw: { periods_schedule_id: x.periodsId, class_unit_id: x.unitId } });
  }
  for (const l of quarterClasses().filter(x => !x.sub)) {
    by.set(l.groupId, l);
  }
  return [...by.values()].sort(compareClasses);
}

/** Собрать классы за год. Уже собраны на этой неделе — ничего не делаем. force — собрать заново. */
async function loadYearClasses(force) {
  const saved = savedYearClasses();
  if (
    state.yearClassesLoading ||
    !isLoggedIn() ||
    (!force && saved && saved.day > shiftDay(today(), -YEAR_CLASSES_DAYS))
  ) {
    return;
  }
  const year = core.schoolYearOf(today());
  const key = settingsKey();
  state.yearClassesLoading = true;
  state.yearClassesFailed = false;
  render();
  const by = new Map();
  try {
    for (const [from, to] of YEAR_PARTS) {
      const of = d => `${d < "08" ? year + 1 : year}-${d}`;
      for (const i of await loadSchedule({ teacher_id: authHeaders["profile-id"], from: of(from), to: of(to) })) {
        if (i.group_id && !isSubstitution(i)) {
          by.set(i.group_id, {
            groupId: i.group_id,
            group: i.group_name || "?",
            subjectId: i.subject_id,
            subject: i.subject_name || "",
            periodsId: i.periods_schedule_id,
            unitId: i.class_unit_id,
          });
        }
      }
    }
    // пустой год — скорее сбой МЭШ, чем учитель без уроков: прежний список не стираем
    if (by.size && key === settingsKey()) {
      const o = settings.get();
      o.classes = { year, day: today(), list: [...by.values()] };
      settings.set(o);
    }
    state.yearClassesFailed = !by.size;
  } catch {
    state.yearClassesFailed = true;
  }
  state.yearClassesLoading = false;
  render();
}

// ===== src/page/quarter/class-list.js =====
/**
 * Классы на «Итогах»: названия, кнопка открытого класса, что в каждом не готово.
 */

/** Предмет, а у индивидуальной группы ещё и ученик: «Труд (технология) · Лисицына О.» */
const subjectTitle = l => {
  const pupil = core.pupilOfGroup(l.group);
  return (l.subject || l.group) + (l.subject && pupil ? ` · ${pupil}` : "");
};

/** Названия классов в списке: группа → предмет. Одинаковые различаем группой или учеником. */
function classTitles(all) {
  const head = x => core.classOf(x.group) || "";
  const same = (x, name) => all.filter(y => head(y) === head(x) && name(y) === name(x)).length > 1;
  const marked = x =>
    same(x, subjectTitle) && !core.pupilOfGroup(x.group) && core.groupMark(x.group)
      ? `${subjectTitle(x)} · ${core.groupMark(x.group)}`
      : subjectTitle(x);
  return new Map(all.map(x => [x.groupId, same(x, marked) ? x.group : marked(x)]));
}

/** Экран, открытый внутри класса: { title, back }, или null — сам класс. */
const quarterScreen = l =>
  state.surveyOpen === l.groupId && isEditingPresets()
    ? {
        title: "Наборы ответов",
        back: () => {
          state.presetEditing = null;
          render();
        },
      }
    : null;

/** Строка сверху: класс и что в нём открыто. Нажатие возвращает на шаг назад: с экрана к классу, от класса к списку. */
function quarterClassButton(l) {
  const screen = quarterScreen(l);
  const name = (core.classOf(l.group) || l.group).toUpperCase();
  return el(
    "div",
    { className: "nav" },
    el(
      "button",
      {
        className: "les",
        "data-group": l.groupId,
        "aria-label": screen
          ? `Назад к классу ${name}. Открыто: ${screen.title}`
          : `К списку классов. Открыт ${l.group}`,
        title: `${l.group}. Нажми, чтобы вернуться к ${screen ? "классу" : "списку классов"}`,
        disabled: state.busy,
        onclick: screen ? screen.back : openClassList,
      },
      el("small", { "aria-hidden": "true" }, "←"),
      el("b", {}, name),
      el(
        "span",
        { className: "one" },
        screen ? screen.title : classTitles(quarterClasses()).get(l.groupId) || subjectTitle(l),
      ),
    ),
    !screen &&
      meshClassIn([l]) !== l &&
      el(
        "button",
        {
          style: "flex:none",
          disabled: state.busy || state.loading || pendingClicks.size > 0,
          title: "Открыть журнал этого класса в МЭШ",
          onclick: () => openJournal(l, true),
        },
        "Открыть в МЭШ",
      ),
  );
}

/** Полоска, если в МЭШ открыт другой класс. */
function quarterMismatch(l) {
  if (!meshClass || meshClassIn([l]) === l || Date.now() - journalRequestedAt < 4000) {
    return null;
  }
  const there = meshClassIn(quarterClasses());
  if (!there && !Array.isArray(state.myClasses)) {
    return null; // список ещё собирается
  }
  const short = g => (core.classOf(g) || g).toUpperCase();
  const same = short(meshClass) === short(l.group);
  return el(
    "div",
    { className: "msg warn apart" },
    el("div", {}, `В МЭШ открыт ${same ? meshClass : short(meshClass)}, а здесь ${same ? l.group : short(l.group)}.`),
    there
      ? el(
          "button",
          {
            disabled: state.busy || pendingClicks.size > 0,
            onclick: () => {
              state.quarterGroupId = there.groupId;
              render();
              loadQuarterClass(there);
            },
          },
          same ? "Показать здесь тот" : `Показать здесь ${short(meshClass)}`,
        )
      : el("div", { className: "s" }, "Твоих уроков в нём за последние четыре недели не нашла."),
  );
}

/** Подсчёт по классу: { min, st, err, low, out, k, bad }. low — не хватает отметок, k — сверка отметок за период. */
function classStatus(l) {
  const c = countsOf(l);
  const min = minimumOf(l);
  const st = rosters[l.groupId] || [];
  const pending = !l.err && !c; // очередь ещё не дошла
  const err = l.err || (c && c.err) || (!c || !c.by ? "нет данных" : null);
  const under =
    err || !min
      ? []
      : st
          .map(s => ({ s, n: (c.by[s.id] || { n: 0 }).n, why: excludedReason(l, s.id) }))
          .filter(x => x.n < min)
          .sort((a, b) => a.n - b.n || a.s.name.localeCompare(b.s.name, "ru"));
  const k = err ? null : checkFinals(l);
  return {
    l,
    min,
    st,
    err,
    pending,
    low: under.filter(x => !x.why),
    out: under.filter(x => x.why),
    k,
    bad: k ? k.miss.length + k.diff.length : 0,
  };
}

// ===== src/page/quarter/all-classes-card.js =====
/**
 * «Итоги», список классов: коротко по каждому, сначала те, где есть что доделать.
 */

/** Список целиком. Пока МЭШ считает, порядок обычный, чтобы строки не прыгали под рукой. */
function allClassesCard() {
  if (!Array.isArray(state.myClasses) || !state.myClasses.length) {
    return classListNote();
  }
  const rows = state.myClasses.map(classStatus).sort((a, b) => compareClasses(a.l, b.l));
  const titles = classTitles(state.myClasses);
  const waiting = rows.filter(x => x.pending).length;
  const isTodo = x => x.low.length > 0 || x.bad > 0 || !!x.err;
  const isDone = x => !isTodo(x) && x.min > 0 && !!x.k;
  const part = (title, list) =>
    list.length > 0 && [el("b", { className: "h2" }, `${title}: ${list.length}`), list.map(x => classCard(x, titles))];
  return el(
    "div",
    { className: "set" },
    waiting > 0
      ? [
          el(
            "b",
            { className: "h2" },
            `Мои классы: ${rows.length}`,
            el("span", { className: "s" }, ` · посчитала ${rows.length - waiting}…`),
          ),
          rows.map(x => classCard(x, titles)),
        ]
      : [
          part("Нужно доделать", rows.filter(isTodo)),
          part("Отметки в порядке", rows.filter(isDone)),
          part(
            "Остальные",
            rows.filter(x => !isTodo(x) && !isDone(x)),
          ),
          !rows.some(x => x.min) &&
            el(
              "div",
              { className: "s" },
              "Минимумы ещё не заданы. ",
              el(
                "button",
                {
                  className: "link",
                  onclick: () => {
                    openSettings("quarter");
                    openSettingsPage("minimums");
                  },
                },
                "Вписать",
              ),
            ),
        ],
  );
}

/** «, из них АЗ: 1»: кому минимум не нужен и почему. */
function exceptions(out) {
  const count = {};
  out.forEach(x => (count[x.why] = (count[x.why] || 0) + 1));
  const parts = Object.entries(count).map(
    ([why, n]) => `${why === "не считаю" ? "не считаю" : shortFinalCode(why)}: ${n}`,
  );
  return parts.length ? `, из них ${parts.join(", ")}` : "";
}

/** Один класс в списке. x — подсчёт из classStatus. */
function classCard({ l, min, st, err, pending, low, out, k, bad }, titles) {
  const p = currentPeriod(l);
  const who = [...new Set([...low.map(x => x.s.name), ...(k ? [...k.miss, ...k.diff].map(x => x.s.name) : [])])].sort(
    (a, b) => a.localeCompare(b, "ru"),
  );
  const calm = !low.length && !bad && !err && min > 0 && !!k; // всё есть — хватит одной строки
  return el(
    "div",
    { className: "card grp" + (low.length || bad ? " lack" : "") },
    el(
      "button",
      {
        className: "gh",
        "data-group": l.groupId,
        title: "Показать всех учеников и отметки: " + l.group,
        onclick: () => openQuarterClass(l.groupId),
      },
      el(
        "span",
        { className: "row lh" },
        el("b", {}, (core.classOf(l.group) || "").toUpperCase()),
        el("span", { className: "one" }, titles.get(l.groupId)),
        icon("open", 16),
      ),
      el(
        "span",
        { className: "s" },
        pending
          ? "Считаю…"
          : calm
            ? `Минимум и ${finalMarkWords(l)[1].toLowerCase()} есть у всех ${st.length}${exceptions(out)}`
            : err
              ? "Не посчитала: " + err
              : !min
                ? "Минимум не задан"
                : (low.length
                    ? `Не хватает: ${low.length} из ${st.length}`
                    : out.length
                      ? "Больше никому не нужно"
                      : `У всех ${st.length} есть минимум`) + ` · ${min} за ${PERIOD_NAMES[p.type]}`,
      ),
      k &&
        !calm &&
        el(
          "span",
          { className: "s" + (bad ? " itw" : "") },
          bad
            ? finalMarkWords(l)[1] +
                ": " +
                [k.miss.length && `нет у ${k.miss.length}`, k.diff.length && `проверить ${k.diff.length}`]
                  .filter(Boolean)
                  .join(", ")
            : `${finalMarkWords(l)[1]} стоят у всех ${k.all}`,
        ),
    ),
    who.length > 0 &&
      el(
        "div",
        { className: "s" },
        who.slice(0, 5).map(shortName).join(", ") + (who.length > 5 ? ` и ещё ${who.length - 5}` : ""),
      ),
  );
}

// ===== src/page/quarter/moved-marks.js =====
/**
 * Ученик с отметками из другой группы: «глазик» у фамилии, как в журнале МЭШ. Нажатие показывает, что это за отметки.
 */

const isMovedOpen = pupil => state.movedOpen === pupil.id;

/** Глазик у фамилии; нет таких отметок — ничего. moved — отметки до перевода. */
function movedEye(pupil, moved) {
  if (!moved || !moved.length) {
    return null;
  }
  const open = isMovedOpen(pupil);
  return el(
    "button",
    {
      className: "eye",
      "aria-label": `${pupil.name}: отметки из другой группы`,
      "aria-expanded": String(open),
      title: `В счёте есть отметки из другой группы: ${moved.length}. Нажми, чтобы ${open ? "убрать" : "посмотреть"}`,
      onclick: () => {
        state.movedOpen = open ? null : pupil.id;
        render();
      },
    },
    icon(open ? "eye" : "eyeClosed", 18),
  );
}

/** Строка под учеником, когда глазик открыт. */
const movedLine = (pupil, moved) =>
  isMovedOpen(pupil) &&
  !!moved &&
  moved.length > 0 &&
  el("div", { className: "s movedl" }, `В другой группе, до перевода: ${moved.join(", ")}`);

// ===== src/page/quarter/one-class-card.js =====
/**
 * Карточка одного класса: период, минимум, чего не хватает, список учеников.
 */

/** Что в классе не готово, коротко; всё в порядке — ничего: это видно по самому списку. Кому не хватает отметок, видно по красным числам. */
function classSummary(L, finals) {
  const guessed = currentPeriod(L).source === "default";
  const lines = [
    guessed && "МЭШ не отдал даты этого класса, это примерные. Проверь их.",
    finals && finals.diff.length > 0 && finalsMismatchText(finals.diff),
  ].filter(Boolean);
  return (
    lines.length > 0 &&
    el(
      "div",
      { className: "msg sum warn" },
      lines.map(t => el("div", {}, t)),
    )
  );
}

/** Сколько отметок у ученика. Нажатие открывает «Не считать»: этому ученику минимум не нужен. */
function pupilCount(L, x, min) {
  const byHand = x.why === "не считаю"; // остальные причины видно в столбце «итог»
  const text = byHand ? `${x.n}, ${x.why}` : min ? `${x.n}/${min}` : String(x.n);
  const className = "cnt" + (min && x.n < min && !x.why ? " low" : "");
  if (!(min > 0 && x.n < min && (!x.why || x.why === "не считаю"))) {
    return el("b", { className }, text);
  }
  const open = state.countOpen === x.s.id;
  return [
    open &&
      el(
        "button",
        {
          className: "mini",
          onclick: () => {
            state.countOpen = null;
            setExcluded(L, x.s.id, !x.why);
          },
        },
        x.why ? "Считать" : "Не считать",
      ),
    el(
      "button",
      {
        className,
        "aria-label": `${x.s.name}: ${text}`,
        "aria-expanded": String(open),
        title: "Нажми, если этому ученику минимум не нужен",
        onclick: () => {
          state.countOpen = open ? null : x.s.id;
          render();
        },
      },
      text,
    ),
  ];
}

/** Итог в закрытой четверти или под замочком: просто что стоит. */
const finalBadge = (L, x) =>
  x &&
  x.stands &&
  el(
    "b",
    {
      className: "itg" + (isFinalCode(x.stands) ? " code" : x.want !== null && +x.stands !== x.want ? " bad" : ""),
      title: isFinalCode(x.stands)
        ? `${FINAL_CODE_NAMES[x.stands] || "Итог: " + x.stands}. В минимум не идёт`
        : `Стоит в МЭШ: ${finalMarkWords(L)[0]}`,
    },
    shortFinalCode(x.stands),
  );

/** Один класс: все ученики, средний, отметка за период, количество. */
function oneClassCard(L) {
  const fk = checkFinals(L);
  const p = currentPeriod(L);
  ensureCounts(L);
  const c = countsOf(L);
  const min = minimumOf(L);
  const num = s => (c && c.by ? c.by[s.id] || { n: 0 } : null);
  const st = (rosters[L.groupId] || [])
    .map(s => ({ s, ...(num(s) || { n: null }) }))
    .sort((a, b) => a.s.name.localeCompare(b.s.name, "ru"));
  const low = min ? st.filter(x => x.n !== null && x.n < min && !(x.why = excludedReason(L, x.s.id))) : [];
  const inp = (v, label, on, w) =>
    el("input", {
      type: "text",
      inputMode: "numeric",
      value: v,
      "aria-label": label,
      className: "tiny",
      style: `width:${w}px`,
      onchange: e => on(e.target.value.trim()),
      onkeydown: e => {
        if (e.key === "Enter") {
          e.target.blur();
        }
      },
    });
  const own = minimumGoal(L).own;
  const rows = finalRows(L);
  const closing = !!rows && isClosingTime(L, rows);
  const closed =
    closing && isPeriodClosed(L, rows) && state.closingOpen !== L.groupId && state.surveyOpen !== L.groupId;
  const view = closing && !closed ? (state.surveyOpen === L.groupId ? "surveys" : "finals") : "days";
  const finalOf = new Map((rows || []).map(x => [x.s.id, x]));
  const pointCell = s =>
    pointsOf(L, s.id)
      .slice(0, 1)
      .map(p =>
        el(
          "b",
          { className: "cnt dot", title: `Точка до ${shortDay(p.until)}: до этого дня в минимум и средний не идёт` },
          `•${p.v}`,
        ),
      );
  const averageCell = x =>
    el("i", { title: "Средний балл по отметкам за период" }, x.w ? formatAverage(x.sum / x.w) : "—");
  return el(
    "div",
    { className: "card" },
    otherPeriodNote(L),
    el(
      "div",
      { className: "row lh" },
      el("b", {}, p.name),
      el(
        "span",
        {
          className: "s when",
          title: p.source === "own" ? "Даты указала ты" : p.source === "mesh" ? "Даты из МЭШ" : "Даты примерные",
        },
        `${p.raw[0]} – ${p.raw[1]}${!c && p.source === "default" ? ", уточняю…" : ""}`,
      ),
      el(
        "button",
        {
          className: "gear pen",
          "aria-label": "Изменить даты",
          title: "Даты и каникулы этого класса",
          onclick: () => {
            openClassCalendar(L);
            render();
          },
        },
        icon("pencil", 18),
      ),
      el("span", { className: "s", style: "margin-left:auto;flex:none" }, "минимум"),
      inp(min || "", "Минимум отметок", v => setMinimum(L, v), 40),
    ),
    own &&
      own !== p.type &&
      minimumOf(L) > 0 &&
      el(
        "div",
        { className: "msg warn" },
        `Минимум в твоём списке указан за ${PERIOD_NAMES[own]}, а считаю за «${PERIOD_NAMES[p.type]}». Проверь число.`,
      ),
    closed && closingLink(L, `✓ ${p.name}: всё закрыто`, true),
    view !== "days" && closingTabs(L, rows),
    view === "surveys"
      ? classSurveyCard(L)
      : c && c.err
        ? el("div", { className: "msg bad" }, "Не посчитала: " + c.err)
        : !c || !c.by
          ? el("div", { className: "s" }, "Считаю…")
          : [
              view === "finals" && finalsBar(L, rows),
              classSummary(L, fk),
              view === "finals" && lowNote(L, rows),
              view === "finals"
                ? pupilTable(
                    ["", { wide: true }, "", "отметок", AVERAGE_COLUMN, "итог"],
                    st.map((x, no) => ({
                      cells: [
                        el("small", {}, String(no + 1)),
                        [el("span", { title: x.s.name }, x.s.name), movedEye(x.s, x.moved)],
                        pointCell(x.s),
                        pupilCount(L, x, min),
                        averageCell(x),
                        finalOf.has(x.s.id) &&
                          (isLockedClass(L)
                            ? finalBadge(L, finalOf.get(x.s.id)) || el("i", {}, "—")
                            : finalSelect(L, finalOf.get(x.s.id))),
                      ],
                      after: movedLine(x.s, x.moved),
                    })),
                  )
                : pupilTable(
                    ["", { wide: true }, "", "отметок", AVERAGE_COLUMN, closed ? "итог" : ""],
                    st.map((x, no) => ({
                      cells: [
                        el("small", {}, String(no + 1)),
                        [el("span", { title: x.s.name }, x.s.name), movedEye(x.s, x.moved)],
                        pointCell(x.s),
                        pupilCount(L, x, min),
                        averageCell(x),
                        closed && finalBadge(L, finalOf.get(x.s.id)),
                      ],
                      after: movedLine(x.s, x.moved),
                    })),
                  ),
              view === "finals" && undecidedNote(rows, low),
              c.movedUnknown &&
                st.some(x => min && x.n !== null && x.n < min) &&
                el(
                  "div",
                  { className: "s" },
                  "Не узнала отметки, поставленные в других группах до перевода. У новых учеников счёт может быть меньше.",
                ),
              !closing && rows && closingLink(L, `${finalMarkWords(L)[1]} и умения`),
            ],
    view !== "surveys" &&
      L.day &&
      el(
        "button",
        {
          style: "margin-top:4px",
          disabled: state.busy || state.loading || pendingClicks.size > 0,
          onclick: () => {
            state.tab = "les";
            state.quarterGroupId = null;
            L.day === state.day && lessonById(L.id)
              ? selectLesson(L.id).then(() => openJournal(lessonById(L.id)))
              : openDay(L.day, L.id, false, L.group);
          },
        },
        `К последнему уроку: ${dayShort(L.day)}`,
      ),
  );
}

// ===== src/page/quarter/quarter-tab.js =====
/**
 * Вкладка «Итоги»: список классов и открытый из него класс, как «Уроки». От выбранного дня не зависит.
 */

/** Вкладка целиком. state.quarterShowAll — открыт список. */
function quarterTab() {
  if (state.calendarDraft && state.calendarDraft.from) {
    return [calendarPage(state.calendarDraft)];
  }
  if (state.quarterShowAll) {
    return [otherPeriodNote(), allClassesCard()].filter(Boolean);
  }
  const l = quarterClass();
  return l ? [quarterClassButton(l), quarterMismatch(l), oneClassCard(l)].filter(Boolean) : [classListNote()];
}

/**
 * Открыт день прошлой четверти, и цифры здесь тоже за неё: говорим об этом сразу, иначе их сравнивают с нынешними.
 * l — открытый класс; без него полоска для списка классов.
 */
function otherPeriodNote(l) {
  const sample = l || (Array.isArray(state.myClasses) ? state.myClasses.find(isOtherPeriod) : null);
  if (!sample || !isOtherPeriod(sample)) {
    return null;
  }
  const p = currentPeriod(sample);
  return el(
    "div",
    { className: "msg warn otherp" },
    el("span", {}, `${l ? `Это ${p.name}` : "Это другая четверть"}: открыт день ${dayShort(viewedDay())}`),
    el(
      "button",
      {
        disabled: state.busy || state.loading || pendingClicks.size > 0,
        onclick: () => {
          state.quarterGroupId = l ? l.groupId : state.quarterGroupId;
          const opened = openDay(today());
          opened && opened.then(() => (l ? loadQuarterClass(l) : loadMyClasses(true)));
        },
      },
      p.type === "q" ? "К сегодняшней" : "К сегодняшнему",
    ),
  );
}

/** Вернуться к списку классов. */
function openClassList() {
  state.quarterShowAll = true;
  state.finalsConfirm = state.countOpen = state.message = null;
  state.closingOpen = state.surveyOpen = state.presetEditing = null;
  dropClassDraft();
  render();
  ui.box.querySelector(".bd").scrollTop = 0;
  loadMyClasses(true);
}

// ===== src/page/homework/drafts.js =====
/**
 * Заготовки ДЗ на сегодня и напоминания, кому ещё не задано.
 */

/** Настройки с заготовками; заготовки сбрасываются с новым днём. */
function homeworkSettings() {
  const o = settings.get();
  if (!o.hw || o.hw.day !== today()) {
    o.hw = { day: today(), text: (o.hw && o.hw.text) || {}, done: {} };
  }
  return o;
}

/** Сохранить текст заготовки. */
function saveDraft(g, t) {
  const o = homeworkSettings();
  o.hw.text[g] = t;
  (o.hwAt = o.hwAt || {})[g] = today();
  delete o.hw.done[g];
  settings.set(o);
}

/** Отметить, что ДЗ группе задано. */
function markHomeworkDone(g, v, keep) {
  const o = homeworkSettings();
  if (v) {
    o.hw.done[g] = 1;
    if (!keep) {
      delete o.hw.text[g];
    }
  } else {
    delete o.hw.done[g];
  }
  settings.set(o);
}

/** Кому сегодня ещё не задано ДЗ. */
function homeworkDue(all) {
  const o = homeworkSettings().hw;
  const n = minuteNow();
  const last = {};
  state.lessons.filter(l => !l.given).forEach(l => (last[l.groupId] = l));
  return Object.values(last)
    .filter(
      l =>
        !o.done[l.groupId] &&
        !(x => x && ((x.items || []).length || x.none || (!x.p && !x.err && x.next === null)))(
          homeworkInfo[l.groupId + "|" + today()],
        ) &&
        (all || (x => x && !x.p)(homeworkInfo[l.groupId + "|" + today()])) &&
        n >= core.mins(l.end) - 5,
    )
    .map(l => ({ l, text: o.text[l.groupId] }));
}

// ===== src/page/homework/homework-api.js =====
/**
 * ДЗ в МЭШ: что задано, отправка с файлами, удаление, отметка «без ДЗ».
 */

// Что уже задано и к какому уроку: спрашиваем МЭШ, а не помним сами
const homeworkInfo = {};
const homeworkKey = l => l.groupId + "|" + state.day;

async function loadHomework(l, force) {
  const day = state.day;
  const k = l.groupId + "|" + day;
  const was = homeworkInfo[k];
  if (was && was.p) {
    return was.p;
  }
  if (was && !force && Date.now() - was.at < 240000) {
    return was;
  }
  const q = { with_lesson_info: true, with_course_calendar_info: true };
  const base = day < today() ? today() : day; // задним числом МЭШ ДЗ не принимает
  const p = (async () => {
    // отметки «без ДЗ» просим сразу, не дожидаясь расписания: так на один круг ожидания меньше
    const absencesAnswer = api("GET", CORE_API + "/homework_absences", {
      sub: "teacherweb",
      q: {
        group_id: l.groupId,
        begin_date: "01.09." + (+day.slice(0, 4) - (+day.slice(5, 7) < 8 ? 1 : 0)),
        end_date: toRuDate(shiftDay(base, 60)),
        page: 1,
        per_page: 100,
      },
    });
    absencesAnswer.catch(() => {}); // ошибку увидим ниже, на await
    const mine = state.lessons.filter(x => x.groupId === l.groupId).map(x => x.id);
    const [own, after] = await Promise.all([
      Promise.all(mine.map(id => loadSchedule({ ...q, ids: id }))),
      loadSchedule({ ...q, group_ids: l.groupId, from: shiftDay(base, 1), to: shiftDay(base, 45) }),
    ]);
    if (!after.length) {
      after.push(
        ...(
          await loadSchedule({
            ...q,
            teacher_id: authHeaders["profile-id"],
            from: shiftDay(base, 1),
            to: shiftDay(base, 45),
          }).catch(() => [])
        ).filter(i => String(i.group_id) === String(l.groupId)),
      );
    }
    const ahead = after
      .filter(i => String(i.group_id || l.groupId) === String(l.groupId) && !i.cancelled && dayOfItem(i) > base)
      .sort((a, b) => dayOfItem(a).localeCompare(dayOfItem(b)));
    const next = ahead.length ? dayOfItem(ahead[0]) : null;
    const ids = new Set();
    own
      .flat()
      .filter(i => mine.includes(i.id))
      .forEach(i => (i.homeworks_to_give || []).forEach(x => ids.add(x.id)));
    const dates = [...new Set(ahead.map(dayOfItem))].slice(0, 8);
    const mineIds = new Set(ids);
    ahead
      .filter(i => dates.includes(dayOfItem(i)))
      .forEach(i => (i.homeworks_to_verify || []).forEach(x => ids.add(x.id)));
    const items = (await Promise.all([...ids].map(readHomework))).filter(
      x => x && (mineIds.has(x.id) || x.to === next || (x.from && x.from >= base)),
    );
    noteEditHours(items);
    const gone = asList(await absencesAnswer).filter(
      x => !x.deleted_at && ((next && core.isoDate(x.date) === next) || core.isoDate(x.date_assigned_on) === day),
    );
    const none = gone.length > 0;
    return {
      next,
      dates,
      base,
      items,
      none,
      gone: gone.map(x => ({ id: x.id, to: core.isoDate(x.date) })),
      at: Date.now(),
    };
  })();
  homeworkInfo[k] = { ...(was || {}), p };
  try {
    return (homeworkInfo[k] = await p);
  } catch (e) {
    homeworkInfo[k] = { err: e.message, at: Date.now() };
    throw e;
  } finally {
    render();
  }
}

/** Прочитать одно ДЗ. */
async function readHomework(id) {
  const w = asList(await api("GET", CORE_API + "/homeworks", { q: { with_entries: true, ids: id } })).find(
    x => String(x.id) === String(id),
  );
  if (!w || w.deleted_at) {
    return null;
  }
  const en = (w.homework_entries || []).filter(e => !e.deleted_at);
  if (!en.length) {
    return null;
  }
  return {
    id,
    eids: en.map(e => e.id).filter(Boolean),
    gid: w.group_id,
    from: core.isoDate(w.date_assigned_on),
    to: core.isoDate(w.date_prepared_for),
    text: en
      .map(e => e.description)
      .filter(Boolean)
      .join("; "),
    isChangeable: w.homework_change_allowed ?? null, // null — МЭШ не сказал
    files: en.reduce((n, e) => n + (e.attachment_ids || e.attachments || []).length, 0),
  };
}

/** Что известно о ДЗ урока; если ничего, запускает загрузку. */
const homeworkOf = l => {
  const x = homeworkInfo[homeworkKey(l)];
  if (!x || (!x.p && Date.now() - x.at > 240000)) {
    loadHomework(l).catch(() => {});
  }
  return homeworkInfo[homeworkKey(l)] || {};
};

// Отправка: один запрос без повторов, под замком (вдруг МЭШ открыт в двух вкладках), потом перечитываем ДЗ из МЭШ
const homeworkFiles = {}; // группа → выбранные файлы; живут, пока открыта вкладка

/** Выбрать файлы к ДЗ. */
function pickFiles(l) {
  const i = el("input", { type: "file", multiple: true });
  i.onchange = () => {
    homeworkFiles[l.groupId] = [...(homeworkFiles[l.groupId] || []), ...i.files];
    if (state.day === today() && !state.homeworkEdit) {
      markHomeworkDone(l.groupId, false);
    }
    render();
  };
  i.click();
}

// Имя поля формы узнаём у самого сайта, когда файл прикрепляют в МЭШ; обычное значение — file
async function uploadFile(f) {
  const fd = new FormData();
  fd.append(settings.get().attKey || "file", f, f.name);
  const hd = { ...authHeaders, "x-mes-subsystem": "journalw", Accept: "application/json" };
  for (const k of Object.keys(hd)) {
    if (/^content-type$/i.test(k)) {
      delete hd[k];
    }
  }
  let q;
  let t;
  try {
    q = await nativeFetch(new URL(CORE_API + "/attachments", location.origin), {
      method: "POST",
      headers: hd,
      body: fd,
      credentials: "include",
    });
    t = await q.text();
  } catch {
    throw new Error(`файл «${f.name}» не загрузился: нет связи`);
  }
  let d = null;
  try {
    d = JSON.parse(t);
  } catch {}
  if (Array.isArray(d)) {
    d = d[0];
  }
  if (!q.ok || !d || !d.id) {
    lastFailure = {
      method: "POST",
      url: CORE_API + "/attachments",
      body: "<файл>",
      status: q.status,
      response: redactText(t),
    };
    throw new Error(
      `МЭШ не принял файл «${f.name}» (${q.status}). ДЗ не отправляла. Прикрепи один файл в самом МЭШ, я запомню, как он это делает`,
    );
  }
  return {
    id: d.id,
    file_file_name: d.file_file_name || f.name,
    file_content_type: d.file_content_type || f.type,
    file_file_size: d.file_file_size || f.size,
    path: d.path,
  };
}

async function sendHomework(l, text, to, auto) {
  const go = async () => {
    const files = homeworkFiles[l.groupId] || [];
    if (!text.trim() && files.length) {
      text = "Задание в файле";
    }
    const st = await loadHomework(l, true);
    text = text.trim();
    if (!text) {
      throw new Error("нет текста");
    }
    if (to && !(st.dates || []).includes(to)) {
      to = null;
    }
    if (to && to !== st.next ? st.items.some(x => x.to === to) : st.items.length || (auto && st.none)) {
      return { dup: 1, st };
    }
    to = to || st.next;
    if (!st.next) {
      throw new Error("это последний урок в расписании МЭШ, задавать не к чему");
    }
    const kids = (state.students[l.groupId] || rosters[l.groupId] || (await loadRoster(l.groupId))).map(x => x.id);
    if (!kids.length) {
      throw new Error("не загрузился список класса");
    }
    const at = [];
    for (const f of files) {
      at.push(await uploadFile(f));
    }
    const post = () =>
      api("POST", CORE_API + "/homeworks", {
        body: {
          group_id: l.groupId,
          teacher_id: +authHeaders["profile-id"],
          date_assigned_on: toRuDate(st.base),
          date_prepared_for: toRuDate(to),
          subject_id: l.subjectId,
          homework_entries: [
            {
              description: text,
              duration: 15,
              student_ids: kids,
              attachment_ids: at.map(x => x.id),
              attachments: at,
              scripts: null,
            },
          ],
        },
      });
    // На этом уроке стоит «без ДЗ», а учитель передумал: сначала задаём, потом снимаем отметку. Если МЭШ отказал из-за неё, снимаем и пробуем ещё раз
    const off = st.gone.filter(x => x.id && x.to === to);
    const clear = async () => {
      for (const x of off) {
        try {
          await api("DELETE", CORE_API + "/homework_absences/" + x.id, { sub: "teacherweb" });
        } catch {}
      }
      const z = await loadHomework(l, true);
      return !z.gone.some(x => x.to === to);
    };
    let res = null;
    let err = null;
    let left = false;
    try {
      res = await post();
    } catch (e) {
      err = e;
    }
    if (off.length && err && err.status >= 400 && err.status < 500 && err.status !== 401 && (await clear())) {
      err = null;
      try {
        res = await post();
      } catch (e) {
        err = e;
      }
    } else if (off.length && res) {
      try {
        left = !(await clear());
      } catch {
        left = true;
      }
    }
    let got = null;
    try {
      got = res && res.id ? await readHomework(res.id) : null;
    } catch {}
    let now = null;
    try {
      now = await loadHomework(l, true);
    } catch {}
    if (!got && now) {
      got = now.items.find(x => x.text === text);
    }
    if (got && String(got.gid) === String(l.groupId) && got.text === text) {
      delete homeworkFiles[l.groupId];
      if (got.files < at.length) {
        throw new Error("ДЗ задано, но без файлов. Прикрепи их в самом МЭШ");
      }
      if (now && !now.items.some(x => x.id === got.id)) {
        now.items.push(got);
      }
      const o = settings.get();
      o.hwOk = 1;
      settings.set(o);
      if (state.day === today()) {
        markHomeworkDone(l.groupId, true);
      } else {
        const q = homeworkSettings();
        delete q.hw.text[l.groupId];
        settings.set(q);
      }
      return { ok: 1, to: got.to || to, left };
    }
    throw new Error(
      err && err.status >= 400 && err.status < 500
        ? err.message
        : (err ? err.message : "в МЭШ его не вижу") + ". Прежде чем повторять, посмотри в журнале",
    );
  };
  return navigator.locks ? navigator.locks.request("meshHelperHw", go) : go();
}

let homeworkToConfirm = null; // убрать ДЗ — со второго нажатия

/** Убрать ДЗ. Первое нажатие переспрашивает. */
async function removeHomework(l, x) {
  if (state.busy) {
    return;
  }
  if (homeworkToConfirm !== x.id) {
    homeworkToConfirm = x.id;
    return render();
  }
  homeworkToConfirm = null;
  state.busy = true;
  state.message = null;
  render();
  let err = null;
  let left = x;
  for (const id of x.eids) {
    try {
      await api("DELETE", `${CORE_API}/homework_entries/${id}`);
    } catch (e) {
      err = e;
    }
  }
  try {
    left = await readHomework(x.id);
  } catch (e) {
    if (e.status === 404) {
      left = null;
    } else {
      err = err || e;
    }
  }
  try {
    await loadHomework(l, true);
  } catch {}
  if (!left) {
    markHomeworkDone(l.groupId, false);
    cancelAutoSend(l.groupId);
    if (x.text && !homeworkSettings().hw.text[l.groupId]) {
      saveDraft(l.groupId, x.text);
    }
  }
  state.busy = false;
  state.message = left
    ? { bad: 1, diag: 1, t: "ДЗ не убралось" + (err ? ": " + err.message : "") + ". Убери его в самом МЭШ." }
    : { reload: 1, t: "✓ ДЗ убрано из МЭШ. Текст остался в поле, можно исправить и задать заново." };
  render();
}

/** Задать ДЗ одному или нескольким классам. */
async function assignHomework(ls, textOf, to, auto) {
  if (state.busy) {
    return;
  }
  state.busy = true;
  state.message = null;
  state.progressText = "Задаю…";
  render();
  const ok = [];
  const bad = [];
  const note1 = [];
  for (const l of ls) {
    const c = (core.classOf(l.group) || l.group).toUpperCase();
    try {
      const x = await sendHomework(l, textOf(l) || "", l === ls[0] ? to : null, auto); // день выбран для первого, у остальных свой ближайший урок
      if (x.left) {
        note1.push(`${c}: отметка «без ДЗ» в МЭШ тоже осталась, при желании сними её там.`);
      }
      delete (state.alsoFor || {})[l.groupId];
      x.dup
        ? bad.push(`${c}: ${x.st.none ? "уже стоит «без ДЗ»" : "ДЗ уже задано"}, второе не отправляла`)
        : ok.push(`${c} на ${dayShort(x.to)}`);
    } catch (e) {
      saveDraft(l.groupId, textOf(l) || "");
      bad.push(`${c}: ${/^ДЗ задано/.test(e.message) ? "" : "ДЗ не задано, "}${e.message}`);
    }
  }
  if (!bad.length) {
    ls.forEach(l => {
      delete (state.homeworkOpen || {})[l.groupId];
    });
  }
  state.busy = false;
  state.progressText = null;
  state.message = {
    bad: bad.length > 0,
    reload: ok.length > 0,
    diag: bad.length > 0,
    t: [ok.length && "✓ ДЗ задано и проверено в МЭШ: " + ok.join(", "), ...note1, ...bad].filter(Boolean).join("\n"),
  };
  render();
}

// ===== src/page/homework/homework-edit.js =====
/**
 * «Изменить» у заданного ДЗ: текст и файлы.
 *
 * Меняем то же самое ДЗ, как это делает сам МЭШ: PUT /homeworks/{id}, в теле всё задание, каким его отдал МЭШ,
 * с новым текстом и файлами. Формат взят из кода страницы учителя (29.12.2026). Второго ДЗ не появляется.
 *
 * Можно ли менять, говорит МЭШ: homework_change_allowed у задания. Часа, когда он закрывает правку, в коде сайта нет,
 * его решает сервер, поэтому запоминаем сами, см. noteEditHours.
 *
 * state.homeworkEdit: { gid, id — номер ДЗ, text, keep — прежние файлы, которые остаются }. Новые файлы — в homeworkFiles.
 */

/** Правится ли сейчас это ДЗ. */
const isEditingHomework = (l, x) =>
  !!state.homeworkEdit && state.homeworkEdit.gid === l.groupId && state.homeworkEdit.id === x.id;

const EDIT_CLOSED = "МЭШ уже закрыл правку этого ДЗ";

/** Почему это ДЗ отсюда не поменять, или null. w — задание из ответа МЭШ, entries — его живые части. */
function editProblem(w, entries) {
  if (w.homework_change_allowed === false) {
    return EDIT_CLOSED + ".";
  }
  if (entries.length !== 1) {
    return "В этом ДЗ несколько заданий сразу, поправь его в самом МЭШ.";
  }
  const [entry] = entries;
  if (isDigitalEntry(entry)) {
    return "Это ЦДЗ: тест отсюда не перенести, поправь его в самом МЭШ.";
  }
  const files = withoutDeleted(entry.attachments);
  if (files.length < (entry.attachment_ids || []).length) {
    return "Не вижу файлы этого ДЗ, поправь его в самом МЭШ, чтобы они не потерялись.";
  }
  return null;
}

/** Прочитать задание целиком. */
async function readWholeHomework(id) {
  const answer = await api("GET", CORE_API + "/homeworks", { q: { with_entries: true, ids: id } });
  const w = asList(answer).find(x => String(x.id) === String(id));
  if (!w || w.deleted_at) {
    throw new Error("этого ДЗ в МЭШ уже нет");
  }
  return { w, entries: withoutDeleted(w.homework_entries) };
}

const closeHomeworkEdit = l => {
  state.homeworkEdit = null;
  delete homeworkFiles[l.groupId];
};

/** Нажали «Изменить»: текст и файлы переходят в поле. */
async function openHomeworkEdit(l, x) {
  state.message = homeworkToConfirm = null;
  state.busy = true;
  render();
  try {
    const { w, entries } = await readWholeHomework(x.id);
    const problem = editProblem(w, entries);
    if (problem) {
      state.message = { bad: 1, t: problem };
    } else {
      delete homeworkFiles[l.groupId];
      const [entry] = entries;
      state.homeworkEdit = {
        gid: l.groupId,
        id: x.id,
        text: entry.description || "",
        keep: withoutDeleted(entry.attachments),
      };
    }
  } catch (e) {
    state.message = { bad: 1, t: `Не прочитала ДЗ: ${e.message}` };
  }
  state.busy = false;
  render();
}

/** Изменить ДЗ в МЭШ и убедиться, что изменилось. Возвращает, что сказать учителю. */
async function changeHomework(l, edit) {
  const { w, entries } = await readWholeHomework(edit.id);
  const problem = editProblem(w, entries);
  if (problem) {
    throw new Error(problem);
  }
  const [entry] = entries;
  const sent = (await readPupilHomeworks([entry.id])).map(sentWork).filter(Boolean).length;
  if (sent) {
    throw new Error(`уже прислали работы: ${sent}. Поправь его в самом МЭШ`);
  }
  const files = [...edit.keep];
  for (const f of homeworkFiles[l.groupId] || []) {
    files.push(await uploadFile(f));
  }
  const text = edit.text.trim() || "Задание в файле";
  const whole = { ...w };
  delete whole.lesson_prepared_for; // это поле МЭШ в запрос не кладёт
  const body = {
    ...whole,
    homework_entries: [
      {
        ...entry,
        homework_id: w.id,
        description: text,
        attachment_ids: files.map(f => f.id),
        attachments: files.map(({ id, file_file_name, file_content_type, file_file_size, path }) => ({
          id,
          file_file_name,
          file_content_type,
          file_file_size,
          path,
        })),
      },
    ],
  };
  let refusal = null;
  await api("PUT", `${CORE_API}/homeworks/${w.id}`, { body }).catch(e => (refusal = e));
  const now = await readHomework(w.id); // верим не ответу, а тому, что теперь лежит в МЭШ
  if (now && now.text === text && now.files === files.length) {
    return { reload: 1, t: `✓ ДЗ${now.to ? " на " + dayShort(now.to) : ""} изменено` };
  }
  if (now && now.text === entry.description && now.files === withoutDeleted(entry.attachments).length) {
    throw refusal || new Error("МЭШ не сохранил правку");
  }
  return { bad: 1, diag: 1, t: "ДЗ в МЭШ теперь не такое, как я отправляла. Открой его в самом МЭШ и проверь." };
}

/**
 * Когда МЭШ закрывает правку ДЗ на завтра: запоминаем самое позднее время, когда было ещё можно, и самое раннее,
 * когда уже нельзя. Разошлись (открыто позже, чем закрыто) — значит, дело не в часе, и ничего не показываем.
 */
function noteEditHours(items) {
  const tomorrow = items.filter(x => x && x.to === shiftDay(today(), 1) && x.isChangeable !== null);
  if (!tomorrow.length) {
    return;
  }
  const o = settings.get();
  const was = o.hwHours || {};
  const now = minuteNow();
  const next = { ...was };
  if (tomorrow.some(x => x.isChangeable)) {
    next.open = Math.max(was.open ?? 0, now);
  }
  if (tomorrow.some(x => !x.isChangeable)) {
    next.closed = Math.min(was.closed ?? 1440, now);
  }
  if (next.open !== was.open || next.closed !== was.closed) {
    o.hwHours = next;
    settings.set(o);
  }
}

/** «МЭШ закрывает правку накануне между 17:50 и 18:05» или null, пока не знаем точнее часа. */
function editHoursNote() {
  const { open, closed } = settings.get().hwHours || {};
  const clock = m => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  return open !== undefined && closed !== undefined && closed > open && closed - open <= 60
    ? `МЭШ закрывает правку накануне между ${clock(open)} и ${clock(closed)}.`
    : null;
}

/** Нажали «Сохранить». */
async function saveHomeworkEdit(l, x) {
  const edit = state.homeworkEdit;
  const added = (homeworkFiles[l.groupId] || []).length;
  if (state.busy) {
    return;
  }
  if (!edit.text.trim() && !edit.keep.length && !added) {
    state.message = { bad: 1, t: "Напиши текст ДЗ или прикрепи файл." };
    return render();
  }
  if (edit.text.trim() === x.text.trim() && edit.keep.length === x.files && !added) {
    closeHomeworkEdit(l); // ничего не поменяли — в МЭШ не ходим
    return render();
  }
  state.busy = true;
  state.message = null;
  render();
  let result;
  const go = () => changeHomework(l, edit);
  try {
    result = await (navigator.locks ? navigator.locks.request("meshHelperHw", go) : go());
    closeHomeworkEdit(l);
  } catch (e) {
    result = { bad: 1, diag: 1, t: `ДЗ не изменила, прежнее на месте: ${e.message}.`.replace(/\.\.$/, ".") };
  }
  try {
    await loadHomework(l, true);
  } catch {}
  state.busy = false;
  state.message = result;
  render();
}

/** Поле правки вместо строки «Задано». */
function homeworkEditForm(l, x) {
  const edit = state.homeworkEdit;
  const added = homeworkFiles[l.groupId] || [];
  const fileRow = (name, drop) =>
    el(
      "div",
      { className: "row lh" },
      el("span", { className: "one", style: "flex:1", title: name }, "📎 " + name),
      el(
        "button",
        {
          "aria-label": "Убрать файл " + name,
          disabled: state.busy,
          onclick: () => {
            drop();
            render();
          },
        },
        "×",
      ),
    );
  return el(
    "div",
    { className: "set" },
    el("div", { className: "s" }, `ДЗ${x.to ? " на " + dayShort(x.to) : ""}`),
    el("textarea", {
      className: "hwt",
      rows: 3,
      "aria-label": `Изменить ДЗ для ${l.group}`,
      value: edit.text,
      disabled: state.busy,
      oninput: e => {
        lastTouchAt = Date.now();
        edit.text = e.target.value;
      },
    }),
    edit.keep.map(f => fileRow(f.file_file_name || "файл", () => (edit.keep = edit.keep.filter(k => k !== f)))),
    added.map((f, k) => fileRow(f.name, () => added.splice(k, 1))),
    el(
      "div",
      { className: "row" },
      el(
        "button",
        { className: "go", disabled: state.busy, onclick: () => saveHomeworkEdit(l, x) },
        state.busy ? "Сохраняю…" : "Сохранить",
      ),
      el("button", { disabled: state.busy, onclick: () => pickFiles(l) }, "📎 Файл"),
      el(
        "button",
        {
          disabled: state.busy,
          onclick: () => {
            closeHomeworkEdit(l);
            state.message = null;
            render();
          },
        },
        "Отмена",
      ),
    ),
  );
}

// ===== src/page/homework/auto-send.js =====
/**
 * Автоотправка ДЗ в назначенное время, если учитель включил её в настройках.
 */

// Забыла задать: в назначенное время отправляем заготовку, а если её нет — запасной текст
const autoSendTime = () => (t => (/^\d\d:\d\d$/.test(t || "") ? t : "16:00"))(settings.get().hwTime);

/** Для урока: назначенное время, но не раньше 10 минут после звонка. */
const autoSendMinute = l => Math.max(core.mins(autoSendTime()), core.mins(l.end) + 10); // урок позже назначенного времени — через 10 минут после него

/** Что будет отправлено: заготовка или запасной текст. */
function autoSendText(l) {
  const o = settings.get();
  const at = (o.hwAt || {})[l.groupId];
  const files = (homeworkFiles[l.groupId] || []).length;
  const draft = at && at >= shiftDay(today(), -7) ? (((o.hw || {}).text || {})[l.groupId] || "").trim() : "";
  return draft || (files ? "Задание в файле" : l.sub || /^группа\s/i.test(l.group) ? "" : (o.hwSpare || "").trim());
}

/** Когда уйдёт первое из забытых ДЗ этого дня, «16:00»; null — само сегодня ничего не уйдёт. */
function nextAutoSend() {
  const o = settings.get();
  if (state.day !== today() || !o.hwAuto || !o.hwOk) {
    return null;
  }
  const { done, no = {} } = homeworkSettings().hw;
  const last = new Map(); // у двух уроков одного класса ДЗ общее, отсчёт от последнего
  state.lessons.filter(l => !l.given).forEach(l => last.set(l.groupId, l));
  const times = [...last.values()]
    .filter(l => {
      const info = homeworkInfo[homeworkKey(l)];
      const isEmpty = info && !info.p && info.next && !info.items.length && !info.none;
      return isEmpty && !done[l.groupId] && !no[l.groupId] && autoSendText(l);
    })
    .map(autoSendMinute);
  if (!times.length) {
    return null;
  }
  const at = Math.min(...times);
  return pad2(Math.floor(at / 60)) + ":" + pad2(at % 60);
}

/** Заранее узнать, что уже задано. */
async function prefetchHomework() {
  if (state.day === today()) {
    for (const { l } of homeworkDue(true)) {
      if (state.day !== today()) {
        return;
      }
      await loadHomework(l).catch(() => {});
    }
  }
}

let autoSendRunning = false;

/** Не отправлять сегодня этой группе. */
const cancelAutoSend = g => {
  const o = homeworkSettings();
  (o.hw.no = o.hw.no || {})[g] = 1;
  settings.set(o);
}; // сегодня этому классу само больше не шлёт

/** Проверка раз в минуту: пора ли отправлять. */
async function autoSendHomework() {
  if (
    autoSendRunning ||
    state.day !== today() ||
    !isLoggedIn() ||
    sessionEnded ||
    state.busy ||
    state.loading ||
    state.plan ||
    pendingClicks.size ||
    !state.lessons.length
  ) {
    return;
  }
  autoSendRunning = true;
  try {
    for (const { l } of homeworkDue(true)) {
      const st = await loadHomework(l);
      if (state.day !== today() || state.busy) {
        return;
      }
      if (st.items.length || st.none) {
        markHomeworkDone(l.groupId, true, true);
        render();
        continue;
      }
      if (!st.next) {
        continue;
      }
      const o = settings.get();
      const text = autoSendText(l);
      if (
        !o.hwAuto ||
        !o.hwOk ||
        !text ||
        (o.hw.no || {})[l.groupId] ||
        minuteNow() < autoSendMinute(l) ||
        Date.now() - lastTouchAt < 120000
      ) {
        continue;
      }
      cancelAutoSend(l.groupId);
      await assignHomework([l], () => text, null, true);
      if (!state.message.bad) {
        const x = homeworkSettings();
        (x.hw.auto = x.hw.auto || {})[l.groupId] = pad2(new Date().getHours()) + ":" + pad2(new Date().getMinutes());
        settings.set(x);
        state.message.t = "Ты не успела задать ДЗ, отправила сама. " + state.message.t;
        render();
      }
    }
  } catch {
  } finally {
    autoSendRunning = false;
  }
}

// ===== src/page/homework/homework-view.js =====
/**
 * ДЗ на экране: кнопка в уроке, строки в списке уроков дня, настройка автоотправки.
 */

// ДЗ по классам дня
function homeworkItem(l, inLesson) {
  const o = homeworkSettings().hw;
  const td = state.day === today();
  const fs = homeworkFiles[l.groupId] || [];
  const st = homeworkOf(l);
  const has = (st.items || []).length > 0;
  const done = has || st.none || (td && o.done[l.groupId]);
  const end = !st.p && !st.err && st.next === null;
  const ds = st.dates || [];
  const pick = ds.includes((state.homeworkTargets || {})[l.groupId]) ? state.homeworkTargets[l.groupId] : st.next;
  const to = !st.next ? "" : `на ${inLesson ? dayShort(pick).replace(/^[^,]*, /, "") : dayShort(pick)}`; // в уроке три кнопки в ряд
  const s = settings.get();
  const tx = autoSendText(l);
  const am = autoSendMinute(l);
  const hm = pad2(Math.floor(am / 60)) + ":" + pad2(am % 60);
  const auto = !(td && st.next && s.hwAuto && s.hwOk)
    ? null
    : (o.no || {})[l.groupId]
      ? "Само сегодня уже не отправлю."
      : tx
        ? `⏰ В ${hm} само уйдёт: «${tx}»`
        : `⏰ В ${hm} отправлять нечего, только напомню.`;
  return el(
    "div",
    { className: inLesson ? "set" : "card" + (done ? " ok" : "") },
    // в уроке заголовок и сворачивание не нужны: над экраном переключатель
    (!inLesson || (done && !has && !st.none)) &&
      el(
        "div",
        { className: "row lh" },
        done && el("b", { className: "yes" }, "✓"),
        el("b", { style: "flex:1" }, "Домашнее задание"),
        done &&
          !has &&
          !st.none &&
          el(
            "button",
            {
              title: "Снять отметку «задано»",
              onclick: () => {
                markHomeworkDone(l.groupId, false);
                render();
              },
            },
            "Не задано",
          ),
        !inLesson &&
          el(
            "button",
            {
              className: "gear fold",
              "aria-label": "Свернуть ДЗ",
              title: "Свернуть",
              onclick: () => {
                delete state.homeworkOpen[l.groupId];
                render();
              },
            },
            "▴",
          ),
      ),
    has
      ? st.items.map(x =>
          isEditingHomework(l, x)
            ? homeworkEditForm(l, x)
            : el(
                "div",
                {},
                el("span", { className: "s" }, `Задано${x.to ? " на " + dayShort(x.to) : ""}: `),
                x.text || "без текста",
                x.files > 0 && el("span", { className: "s" }, ` · файлов: ${x.files}`),
                x.isChangeable === false && el("div", { className: "s" }, EDIT_CLOSED + "."),
                x.eids.length > 0 &&
                  x.isChangeable !== false &&
                  !isFutureDay() &&
                  el(
                    "div",
                    { className: "row", style: "margin-top:6px" },
                    homeworkToConfirm !== x.id &&
                      x.to > today() &&
                      el("button", { disabled: state.busy, onclick: () => openHomeworkEdit(l, x) }, "Изменить"),
                    el(
                      "button",
                      {
                        className: homeworkToConfirm === x.id ? "warnb" : "",
                        disabled: state.busy,
                        onclick: () => removeHomework(l, x),
                      },
                      homeworkToConfirm === x.id ? "Точно убрать из МЭШ?" : "Убрать",
                    ),
                    homeworkToConfirm === x.id &&
                      el(
                        "button",
                        {
                          onclick: () => {
                            homeworkToConfirm = null;
                            render();
                          },
                        },
                        "Оставить",
                      ),
                  ),
                x.isChangeable !== false &&
                  !isFutureDay() &&
                  x.to > today() &&
                  editHoursNote() &&
                  el("div", { className: "s" }, editHoursNote()),
              ),
        )
      : done && !st.none
        ? null
        : end
          ? el(
              "div",
              { className: "s" },
              st.none
                ? "Сейчас отмечено «без ДЗ». Дальше в расписании МЭШ у этого класса уроков нет, задавать не к чему."
                : "Дальше в расписании МЭШ у этого класса уроков нет, а ДЗ задаётся только к уроку. Появится следующий урок, и здесь можно будет задать. Напоминать не буду.",
            )
          : [
              st.none && el("div", { className: "s" }, "Сейчас отмечено «без ДЗ». Задашь ДЗ, и отметка снимется."),
              el("textarea", {
                className: "hwt",
                rows: 2,
                placeholder: "Например: §12, №3",
                "aria-label": `ДЗ для ${l.group}`,
                value: o.text[l.groupId] || "",
                oninput: e => {
                  lastTouchAt = Date.now();
                  saveDraft(l.groupId, e.target.value);
                },
              }),
              ...fs.map((f, k) =>
                el(
                  "div",
                  { className: "row lh" },
                  el("span", { className: "one", style: "flex:1", title: f.name }, "📎 " + f.name),
                  el(
                    "button",
                    {
                      "aria-label": "Убрать файл " + f.name,
                      onclick: () => {
                        fs.splice(k, 1);
                        render();
                      },
                    },
                    "×",
                  ),
                ),
              ),
              el(
                "div",
                { className: "row" },
                el(
                  "button",
                  {
                    className: "go",
                    disabled: state.busy || isFutureDay() || !!st.p || !st.next,
                    onclick: () => {
                      const t = (homeworkSettings().hw.text[l.groupId] || "").trim();
                      if (!t && !fs.length) {
                        state.message = { bad: 1, t: "Напиши текст ДЗ или прикрепи файл." };
                        return render();
                      }
                      const w = (state.homeworkTargets || {})[l.groupId];
                      assignWithOthers(l, t, ds.includes(w) ? w : st.next);
                    },
                  },
                  state.busy
                    ? "Задаю…"
                    : `Задать ${to}${lessonsAlsoFor(l).length ? ` и ещё ${lessonsAlsoFor(l).length}` : ""}`,
                ),
                el("button", { disabled: state.busy, onclick: () => pickFiles(l) }, "📎 Файл"),
                !st.none &&
                  el(
                    "button",
                    {
                      disabled: state.busy || isFutureDay(),
                      onclick: () => {
                        planVersion++;
                        fillPlan({ kind: "nohw", lesson: l }, planVersion);
                      },
                    },
                    "Без ДЗ",
                  ),
              ),
              el(
                "div",
                { className: "s" },
                st.p
                  ? "Смотрю в МЭШ…"
                  : st.err
                    ? "Не проверила, задано ли: " + st.err
                    : isFutureDay()
                      ? "Сохраняется само. Задать можно в день урока."
                      : ds.length > 1
                        ? el(
                            "label",
                            { className: "row", style: "flex-wrap:nowrap" },
                            el("span", { className: "s", style: "white-space:nowrap" }, "На урок"),
                            selectBox(
                              ds.map((d, k) => [d, dayShort(d) + (k ? "" : " (ближайший)")]),
                              pick,
                              v => {
                                (state.homeworkTargets = state.homeworkTargets || {})[l.groupId] = v;
                                const a = ui.root.activeElement;
                                a && a.blur();
                                render();
                              },
                              "К какому уроку задать",
                            ),
                          )
                        : st.next
                          ? `Следующий урок ${dayShort(st.next)}.`
                          : "Следующий урок не нашла.",
              ),
              auto && el("div", { className: "s aut" }, auto),
              readyHomework(l),
              !isFutureDay() && st.next && alsoForClasses(l),
            ],
  );
}

const isHomeworkOpen = l => !l.given && !!(state.homeworkOpen || {})[l.groupId];

/** Что с ДЗ класса: { it — задание, text — словами, end — задавать не к чему, ok — задано или не нужно, mark — знак }. */
function homeworkStatus(L) {
  const st = homeworkOf(L);
  const it = (st.items || [])[0];
  const done = state.day === today() && homeworkSettings().hw.done[L.groupId];
  const end = !st.p && !st.err && st.next === null && !it && !st.none;
  const draft = homeworkSettings().hw.text[L.groupId] || (homeworkFiles[L.groupId] || []).length;
  const [text, mark] = it
    ? [`ДЗ${it.to ? " на " + dayShort(it.to) : ""}: ${it.text || "без текста"}${it.files ? ` 📎${it.files}` : ""}`, "✓"]
    : st.none
      ? ["Без ДЗ", "✓"]
      : end
        ? ["ДЗ: последний урок в расписании", "—"]
        : st.err
          ? ["ДЗ: не удалось проверить в МЭШ", "?"]
          : st.p && !st.at
            ? ["ДЗ: смотрю в МЭШ…", "…"]
            : done
              ? ["ДЗ задано", "✓"]
              : draft
                ? ["ДЗ: заготовка, ещё не задано", "+"]
                : ["ДЗ не задано", "+"];
  const isBlank = text === "ДЗ не задано";
  return { it, text, isBlank, end, mark, none: st.none, ok: mark === "✓", done: done && !it };
}

/** Раскрыть ДЗ класса. */
function openHomework(L, status) {
  if (status.done) {
    markHomeworkDone(L.groupId, false);
  }
  (state.homeworkOpen = state.homeworkOpen || {})[L.groupId] = L.id;
  render();
}

/** Показать в уроке "marks", "check" или "give". Черновик ДЗ и выбранные отметки остаются. */
function showInLesson(L, view) {
  state.viewer = state.checkPupil = state.message = state.comment = null;
  state.checkFormsOpen = state.checkIfAny = false;
  state.checkOnly = state.checkDone = null;
  state.checkOpen = view === "check" ? checkKey(L) : null;
  delete (state.homeworkOpen || {})[L.groupId];
  view === "give" ? openHomework(L, homeworkStatus(L)) : render();
}

/** Переключатель урока: «Отметки», «Проверить», домик с плюсом — задать. Все три всегда на месте. Сколько ждут — пока экран не открыт. */
function lessonSwitch(L) {
  if (L.given) {
    return null;
  }
  const status = homeworkStatus(L);
  const { next } = homeworkOf(L);
  const isGiving = isHomeworkOpen(L);
  const parts = checkParts(L);
  const isChecking = !isGiving && isCheckOpen(L);
  // один ученик может ждать и за тест, и за фото
  const waits = new Set((parts || []).flatMap(x => waitingRows(x).map(r => r.pupil.id))).size;
  const button = (view, on, props, ...text) =>
    el(
      "button",
      {
        "aria-pressed": String(on),
        disabled: state.busy,
        onclick: () => showInLesson(L, view),
        ...props,
        className: `${on ? "sel " : ""}${props.className || ""}`,
      },
      text,
    );
  const dateOf = day => dayShort(day).replace(/^[^,]*, /, "");
  const to = (status.it && status.it.to) || next;
  return el(
    "div",
    { className: "sw" },
    button("marks", !isGiving && !isChecking, {}, "Отметки"),
    button(
      "check",
      isChecking,
      {
        className: parts ? "" : "pale",
        title: parts
          ? `Проверить, что сделали к ${dayShort(dayOfLesson(L))}${waits ? `. Ждут тебя: ${waits}` : ""}`
          : "Проверять пока нечего",
        "aria-label": `Проверить ДЗ к ${dayShort(dayOfLesson(L))}`,
      },
      icon("houseTick"),
      `Проверить${waits && !isChecking ? ` · ${waits}` : ""}`,
    ),
    button(
      "give",
      isGiving,
      {
        // задавать не к чему — кнопка бледная, но открывается и объясняет почему
        className: "hwb" + (status.ok ? " ok" : "") + (status.end ? " pale" : ""),
        "aria-label": status.text,
        "aria-expanded": String(isGiving),
        title: status.text,
        onclick: () => showInLesson(L, isGiving ? "marks" : "give"),
      },
      icon(status.ok ? "houseTick" : "housePlus"),
      status.none ? "без ДЗ" : to ? `на ${dateOf(to)}` : status.ok ? "задано" : status.end ? "нет урока" : "на …",
    ),
  );
}

// Esc: с «Проверить» и «Задать ДЗ» обратно к отметкам
addEventListener(
  "keydown",
  e => {
    const L = ui && panelVisible && state.tab === "les" && lessonById(state.selectedLessonId);
    const isOther = state.viewer || state.plan || state.helpTopic || state.calendarMonth || openedDropdown;
    if (e.key !== "Escape" || !L || isOther || state.busy || !(isHomeworkOpen(L) || isCheckOpen(L))) {
      return;
    }
    const inside = ui.root.activeElement;
    const a = inside || document.activeElement;
    // в поле комментария Esc только выходит из поля, а в полях МЭШ клавиша не наша
    if (a && /^(TEXTAREA|INPUT|SELECT)$/.test(a.tagName) && !a.classList.contains("hwt")) {
      return;
    }
    inside && inside.blur();
    showInLesson(L, "marks");
  },
  true,
);

/**
 * Экран «Задать ДЗ» в уроке. Что задали на прошедшем уроке, показываем, только если это не то же самое ДЗ,
 * что уже стоит ниже.
 */
function giveScreen(L) {
  const facts = state.day < today() ? lessonFactsOf(L).homework || [] : [];
  const now = homeworkOf(L).items || [];
  const other = facts.filter(f => !now.some(x => x.to === f.to && x.text === f.text));
  return [
    other.length > 0 &&
      el("div", {}, el("b", { className: "h2" }, `На уроке ${dayShort(state.day)}`), lessonFactsRow(L)),
    homeworkItem(L, true),
  ].filter(Boolean);
}

/** Строка ДЗ в списке уроков дня. */
function homeworkRow(L) {
  if (L.given || state.day < today()) {
    return lessonFactsRow(L);
  }
  const open = isHomeworkOpen(L);
  if (open && state.homeworkOpen[L.groupId] === L.id) {
    return homeworkItem(L);
  }
  const status = homeworkStatus(L);
  if (status.end) {
    return el("div", { className: "row lh hwr" }, el("span", { className: "s" }, "Последний урок"));
  }
  return el(
    "div",
    { className: "row lh hwr" },
    el(
      "span",
      { className: "one" + (status.it ? "" : " s"), style: "flex:1", title: status.text },
      (status.it || status.none) && el("b", { className: "yes" }, "✓ "),
      status.isBlank ? "" : status.text, // не задано: об этом говорит сама кнопка
    ),
    !open &&
      el(
        "button",
        { className: status.ok ? "link" : "", onclick: () => openHomework(L, status) },
        status.it ? "Открыть" : "Задать ДЗ",
      ),
  );
}

/** Настройка автоотправки. */
function autoSendCard() {
  const s = settings.get();
  const up = f => {
    const x = settings.get();
    f(x);
    settings.set(x);
    render();
  };
  const now = autoSendTime();
  const ts = [];
  for (let m = 12 * 60; m <= 22 * 60; m += 30) {
    ts.push(pad2(Math.floor(m / 60)) + ":" + pad2(m % 60));
  }
  if (!ts.includes(now)) {
    (ts.push(now), ts.sort());
  }
  const time = selectBox(
    ts.map(x => [x, x]),
    now,
    v =>
      up(x => {
        x.hwTime = v;
      }),
    "Во сколько задать само",
  );
  time.classList.add("tm");
  return [
    el(
      "div",
      { className: "row", style: "flex-wrap:nowrap" },
      el(
        "label",
        { className: "row chk", style: "flex:1" },
        el("input", {
          type: "checkbox",
          checked: !!(s.hwAuto && s.hwOk),
          disabled: !s.hwOk,
          onchange: e =>
            up(x => {
              x.hwAuto = e.target.checked;
            }),
        }),
        el("span", {}, "Если забуду, задать само в"),
      ),
      time,
    ),
    !s.hwOk && el("div", { className: "s" }, "Галочка включится, когда задашь первое ДЗ кнопкой."),
    el("input", {
      type: "text",
      className: "spare keepf",
      "aria-label": "Запасной текст ДЗ",
      placeholder: "Запасной текст, например: повторить материал урока",
      value: s.hwSpare || "",
      onchange: e =>
        up(x => {
          x.hwSpare = e.target.value.trim();
        }),
      onblur: () => setTimeout(render, 0),
    }),
    el(
      "div",
      { className: "s" },
      "Каждому классу уйдёт то, что написано в его поле ДЗ. Если пусто, запасной текст. Нет ни того ни другого, просто напомню. Вкладка МЭШ должна быть открыта.",
    ),
  ];
}

// ===== src/page/homework/pupil-works.js =====
/**
 * Работы, которые ребята прислали к ДЗ: фото, файлы и текст ответа. Ответить на них — homework/work-reply.js.
 * Список ДЗ и присланное берём теми же запросами, что страница «Проверка задания» в МЭШ. У себя работы не храним.
 */

const WORKS_FRESH_MS = 600000;
const WORKS_BEFORE = 10; // за сколько прошедших и будущих дней смотреть, кроме открытого
const WORKS_AFTER = 3;
const TO_CHECK = 2; // статус МЭШ «Требует проверки»

/**
 * { at, day, list, p — загружается }. list — [{ gid, to, total, sent, digital, ordinary, text }]: присланное всё вместе,
 * только к ЦДЗ и только к обычному заданию. Работа — { key, sid, name, files, answer, status, reply }.
 */
let worksBook = null;

let allHomeworks = []; // все ДЗ своих групп за год, как их отдал МЭШ: отсюда же «Взять готовое»

/** Что ответил МЭШ, для отчёта. */
const worksNotes = {};

const withoutDeleted = list => (list || []).filter(x => x && !x.deleted_at);

/** ЦДЗ ли это. Обычно МЭШ помечает сам, но тест, приложенный к обычному заданию, — тоже ЦДЗ, хоть и без пометки. */
const isDigitalEntry = e => !!e.is_digital_homework || /"type"\s*:\s*"TestSpec/.test(String(e.data || ""));

/** Присланное одним учеником или null, если он ничего не прислал. */
function sentWork(r) {
  const files = withoutDeleted(r.attachments)
    .filter(f => f.path)
    .map(f => ({
      id: f.id,
      name: f.file_file_name || "",
      type: f.file_content_type || "",
      size: f.file_file_size,
      path: f.path,
    }));
  const said = ((r.homework_entry || {}).homework_entry_student_answer || {}).answer;
  const answer = String(said || "").trim();
  return files.length || answer
    ? {
        key: `${r.id}:${files.length}:${answer.length}`,
        sid: r.student_id,
        name: r.student_name || "",
        files,
        answer,
        status: (r.status || {}).id,
        reply: replyOf(r),
      }
    : null;
}

/** Ответы учеников на задания. Сразу несколько заданий в запросе: если какое-то не пришло, спрашиваем его отдельно. */
async function readPupilHomeworks(entryIds) {
  const read = async (ids, perPage) =>
    asList(
      await api("GET", CORE_API + "/student_homeworks", {
        q: { homework_entry_ids: ids.join(","), page: 1, per_page: perPage },
      }),
    );
  const rows = [];
  const alone = [];
  for (let k = 0; k < entryIds.length; k += 8) {
    const ids = entryIds.slice(k, k + 8);
    const got = await read(ids, 300).catch(() => []);
    const isWhole = got.length < 300 && (ids.length === 1 || got.length % 50 !== 0); // ровно 50 или 100 — похоже на обрезанный ответ
    const seen = new Set(isWhole ? got.map(r => String(r.homework_entry_id)) : []);
    rows.push(...(isWhole ? got : []));
    alone.push(...ids.filter(id => !seen.has(String(id))));
  }
  for (const id of alone.slice(0, 30)) {
    rows.push(...(await read([id], 100)));
  }
  Object.assign(worksNotes, { entries: entryIds.length, alone: alone.length, rows: rows.length });
  return [...new Map(rows.map(r => [r.id, r])).values()];
}

/** Работы по ученикам; два задания к одному уроку складываются в одну работу. */
function gatherWorks(rows) {
  const by = new Map();
  for (const work of rows.map(sentWork).filter(Boolean)) {
    const same = by.get(work.sid);
    by.set(
      work.sid,
      same
        ? {
            ...same,
            files: [...same.files, ...work.files],
            answer: [same.answer, work.answer].filter(Boolean).join("\n"),
            reply: same.reply.answerId ? same.reply : work.reply,
            key: same.key + "+" + work.key,
            status: [same.status, work.status].includes(TO_CHECK) ? TO_CHECK : same.status,
          }
        : work,
    );
  }
  return [...by.values()].sort((a, b) => a.name.localeCompare(b.name, "ru"));
}

/** Перечитать присланное за неделю и за открытый день. */
async function loadWorks() {
  const around = scheduleAround();
  if (!around.d || (worksBook && worksBook.p)) {
    return;
  }
  const day = state.day;
  const mine = [...around.d.filter(i => !isGivenAway(i) && !isSubstitution(i)).map(i => i.group_id)];
  const groups = [...new Set([...mine, ...state.lessons.filter(l => !l.given && !l.sub).map(l => l.groupId)])];
  worksBook = { list: [], ...worksBook, at: Date.now(), day, p: true };
  try {
    const all = groups.length
      ? asList(
          await api("GET", CORE_API + "/homeworks", {
            q: { teacher_id: authHeaders["profile-id"], group_ids: groups.join(","), with_entries: true },
          }),
        )
      : [];
    noteHomeworkLessons(all);
    // баллы ЦДЗ и фото друг от друга не зависят: не пришло одно, другое всё равно покажем
    const digital = loadDigital(all, day).catch(e => (digitalNotes.err = e.message));
    const isNear = to => to === day || (to >= shiftDay(today(), -WORKS_BEFORE) && to <= shiftDay(today(), WORKS_AFTER));
    allHomeworks = withoutDeleted(all);
    const byLesson = new Map();
    for (const w of allHomeworks) {
      const to = core.isoDate(w.date_prepared_for);
      if (!to || !isNear(to)) {
        continue;
      }
      const key = w.group_id + "|" + to;
      const x = byLesson.get(key) || { gid: w.group_id, to, entries: [] };
      x.entries.push(...withoutDeleted(w.homework_entries));
      byLesson.set(key, x);
    }
    const near = [...byLesson.values()].filter(x => x.entries.length);
    const rows = await readPupilHomeworks(near.flatMap(x => x.entries.map(e => e.id)));
    const list = near.map(({ gid, to, entries }) => {
      const rowsOf = part => {
        const ids = new Set(part.map(e => String(e.id)));
        return rows.filter(r => ids.has(String(r.homework_entry_id)));
      };
      const digital = entries.filter(isDigitalEntry);
      const ordinary = entries.filter(e => !isDigitalEntry(e));
      return {
        gid,
        to,
        text: entries
          .map(e => String(e.description || "").trim())
          .filter(Boolean)
          .join("; "),
        total: new Set(rowsOf(entries).map(r => String(r.student_id))).size,
        sent: gatherWorks(rowsOf(entries)),
        digital: gatherWorks(rowsOf(digital)),
        ordinary: gatherWorks(rowsOf(ordinary)),
      };
    });
    await noteMarkedWorks(list);
    worksBook = { at: Date.now(), day, list, p: true };
    render(); // скрепки уже можно показать, баллы ЦДЗ читаются дольше
    await digital;
    worksBook = { ...worksBook, p: false };
    Object.assign(worksNotes, {
      homeworks: all.length,
      near: near.length,
      sent: list.map(x => x.sent.length),
      err: null,
    });
  } catch (e) {
    worksBook = { ...worksBook, at: Date.now(), p: false };
    worksNotes.err = e.message;
  }
  render();
}

/** Перечитать, если пора. Уроки, отметки и ДЗ важнее: пока они грузятся, ждём. */
function ensureWorks() {
  if (!state.day || state.loading || state.busy || state.daySummary === "wait" || (worksBook && worksBook.p)) {
    return;
  }
  const isFresh = worksBook && Date.now() - worksBook.at < WORKS_FRESH_MS;
  if (!isFresh || (worksBook.day !== state.day && !worksBook.list.some(x => x.to === state.day))) {
    loadWorks();
  }
}

/** Прочитано ли присланное к этому дню. Пока нет, говорить «никто не прислал» нельзя. */
const isWorksDayRead = day =>
  !!worksBook &&
  !worksBook.p &&
  !worksNotes.err &&
  (day === worksBook.day || (day >= shiftDay(today(), -WORKS_BEFORE) && day <= shiftDay(today(), WORKS_AFTER)));

const dayOfLesson = L => dayOfItem(L.raw || {}) || state.day;

/** Присланное группой к этому дню или null. */
const worksAt = (gid, day) =>
  ((worksBook || {}).list || []).find(x => String(x.gid) === String(gid) && x.to === day) || null;

/** Присланное к этому уроку или null. */
function worksOf(L) {
  if (L.given || L.sub) {
    return null;
  }
  ensureWorks();
  const found = worksAt(L.groupId, dayOfLesson(L));
  return found && found.sent.length ? found : null;
}

/** Работа из двух заданий просмотрена, когда просмотрены обе части. */
function isWorkSeen(w) {
  const seen = settings.get().seenWorks || [];
  return seen.includes(w.key) || w.key.split("+").every(part => seen.includes(part));
}

/** Работу посмотрели или скачали: в «Делах» она больше не ждёт. */
function markWorksSeen(works) {
  const fresh = works.filter(w => !isWorkSeen(w)).flatMap(w => w.key.split("+"));
  if (fresh.length) {
    const o = settings.get();
    o.seenWorks = [...(o.seenWorks || []), ...fresh].slice(-400);
    settings.set(o);
  }
}

/** Кому за присланное уже стоит отметка в столбце ЦДЗ или «Домашнее задание»: в «Делах» такие не ждут. */
async function noteMarkedWorks(list) {
  for (const x of list.filter(w => w.sent.some(s => s.status === TO_CHECK && !isWorkSeen(s)))) {
    const lesson = lessonOn(x.gid, x.to);
    if (lesson && x.to <= today()) {
      const rows = await api("GET", CORE_API + "/marks", {
        q: { schedule_lesson_id: lesson.id, with_non_numeric_entries: true },
      }).catch(() => []);
      x.marked = asList(rows)
        .filter(m => m.deleted_by == null)
        .map(m => String(m.student_profile_id));
    }
  }
}

/** Урок группы в этот день: { id, group } или undefined. */
function lessonOn(gid, day) {
  const opened = day === state.day && state.lessons.find(l => String(l.groupId) === String(gid));
  const known = ((mySchedule || {}).d || []).find(i => String(i.group_id) === String(gid) && dayOfItem(i) === day);
  return opened || (known && { id: known.id, group: known.group_name || "" });
}

// ===== src/page/homework/work-files.js =====
/**
 * Файлы присланных работ: открыть, скачать один или весь класс архивом. Живут, пока открыта вкладка.
 *
 * МЭШ отдаёт только хвост адреса (/attachments/files/…). Начало узнаём у самой страницы, когда она открывает файл,
 * а до этого пробуем известные. Верим ответу, только если это не страница и размер совпал с названным в МЭШ.
 */

const FILE_PLACES = ["/ej", "", "/api/ej/core/teacher", "/api/ej/core/teacher/v1"];
const FILES_KEPT = 40;

const fileUrls = new Map(); // id файла → { url } или { err } или { p }
const fileTries = []; // для отчёта
const askedAddresses = new Set(); // наши собственные пробы: подсказкой от МЭШ они не считаются

/** Запомнить, откуда страница МЭШ берёт файлы. Чужим сайтам не верим. */
function learnFilePlace(address) {
  const found = /^https:\/\/([a-z0-9.-]+\.)?mos\.ru(?=\/).*?(?=\/attachments\/files\/)/i.exec(address || "");
  if (found && !askedAddresses.has(address) && settingsKey() && settings.get().filePlace !== found[0]) {
    const o = settings.get();
    o.filePlace = found[0];
    settings.set(o);
  }
}

/** Скачать файл. Ключ входа отправляем только самому МЭШ. */
async function fetchFile(file) {
  if (file.uuid) {
    return fetchRegistryPhoto(file);
  }
  document
    .querySelectorAll('a[href*="/attachments/files/"], img[src*="/attachments/files/"]')
    .forEach(e => learnFilePlace(e.href || e.src));
  const places = [...new Set([settings.get().filePlace, ...FILE_PLACES.map(p => location.origin + p)].filter(Boolean))];
  for (const place of places) {
    const url = new URL(place + encodeURI(decodeURI(file.path)));
    const own = url.origin === location.origin;
    askedAddresses.add(url.href);
    try {
      const r = await nativeFetch(url, {
        headers: own ? { ...authHeaders, "x-mes-subsystem": "journalw" } : {},
        credentials: own ? "include" : "omit",
      });
      const type = r.headers.get("content-type") || "";
      const blob = r.ok && !/text\/html|json/i.test(type) ? await r.blob() : null;
      const isIt = !!blob && blob.size > 0 && (!file.size || blob.size === +file.size);
      fileTries.push({ place, status: r.status, type, isIt });
      if (isIt) {
        askedAddresses.delete(url.href);
        learnFilePlace(url.href);
        return blob;
      }
    } catch {
      fileTries.push({ place, status: 0 });
    }
    fileTries.splice(0, fileTries.length - 12);
  }
  throw new Error("Не нашла, где МЭШ хранит файл");
}

/** Фото для показа: { url }, { err } или { p }, пока грузится. */
function shownFile(file) {
  const known = fileUrls.get(file.id);
  if (known) {
    return known;
  }
  fileUrls.set(file.id, { p: true });
  fetchFile(file)
    .then(
      blob => fileUrls.set(file.id, { url: URL.createObjectURL(blob) }),
      e => fileUrls.set(file.id, { err: e.message }),
    )
    .then(() => {
      for (const [id, x] of [...fileUrls].slice(0, Math.max(0, fileUrls.size - FILES_KEPT))) {
        x.url && URL.revokeObjectURL(x.url);
        fileUrls.delete(id);
      }
      render();
    });
  return fileUrls.get(file.id);
}

/** Отдать браузеру как скачанный файл. */
function saveToDisk(blob, name) {
  const url = URL.createObjectURL(blob);
  el("a", { href: url, download: name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

const FILE_HELP =
  "Открой это ДЗ в МЭШ, нажми там на любой присланный файл и попробуй ещё раз: я запомню, где он лежит.";

/** Скачать работы. Один файл — как есть, несколько — архивом. works — присланное, title — название архива. */
async function downloadWorks(works, title, pupilName) {
  if (state.worksLoading) {
    return;
  }
  const names = core.workFileNames(works.map(w => ({ pupil: pupilName(w), files: w.files })));
  const all = works.flatMap((w, k) => w.files.map((file, n) => ({ file, name: names[k][n] })));
  const ready = [];
  const missed = [];
  state.message = null;
  for (const [k, { file, name }] of all.entries()) {
    state.worksLoading = `Скачиваю ${k + 1} из ${all.length}…`;
    render();
    try {
      ready.push({ name, blob: await fetchFile(file) });
    } catch {
      missed.push(name);
      if (!ready.length && missed.length > 1) {
        missed.push(...all.slice(k + 1).map(x => x.name)); // дело не в одном файле, остальные не мучаем
        break;
      }
    }
  }
  if (ready.length === 1 && all.length === 1) {
    saveToDisk(ready[0].blob, ready[0].name);
  } else if (ready.length) {
    const files = await Promise.all(
      ready.map(async x => ({ name: x.name, data: new Uint8Array(await x.blob.arrayBuffer()) })),
    );
    saveToDisk(new Blob(core.zipParts(files), { type: "application/zip" }), title);
  }
  state.worksLoading = null;
  if (!missed.length) {
    markWorksSeen(works);
  }
  state.message = !missed.length
    ? { t: `✓ Скачано файлов: ${ready.length}. Они в папке «Загрузки».` }
    : ready.length
      ? { bad: 1, diag: 1, t: `Скачано файлов: ${ready.length}. Не скачались: ${missed.join(", ")}.` }
      : { bad: 1, diag: 1, t: `Файлы не скачались. ${FILE_HELP}` };
  render();
}

// ===== src/page/homework/work-reply.js =====
/**
 * Ответ ученику на присланную работу, без отметки: «Переделай № 3». В МЭШ это «Комментарий учителя» к ответу ученика.
 *
 * Запрос взят из кода страницы учителя (29.12.2026): POST /homework_entry_teacher_answer, правка — PUT туда же с номером.
 * Привязан ответ не к файлу, а к текстовому ответу ученика: нет его — и на странице МЭШ кнопка отправки неактивна.
 *
 * work.reply: { entry — задание, sid — ученик, answerId — ответ ученика, id и text — что уже ответил учитель }.
 */

const replyKey = reply => reply.entry + "|" + reply.sid;

/** Куда отвечать по записи МЭШ о работе ученика. */
function replyOf(r) {
  const said = (r.homework_entry || {}).homework_entry_student_answer || {};
  const own = said.homework_entry_teacher_answer || {};
  return {
    entry: r.homework_entry_id,
    sid: r.student_id,
    answerId: said.id || null,
    id: own.id || null,
    text: String(own.answer || "").trim(),
  };
}

/** Отправить ответ и увидеть его в МЭШ. */
async function sendReply(work) {
  const { reply, name } = work;
  const text = (state.replies[replyKey(reply)] ?? reply.text).trim();
  if (state.busy || !text || text === reply.text) {
    return;
  }
  state.busy = true;
  state.message = null;
  render();
  const url = CORE_API + "/homework_entry_teacher_answer";
  const body = {
    answer: text,
    homework_entry_id: reply.entry,
    homework_entry_student_answers_id: reply.answerId,
    student_id: reply.sid,
    updated_at: `${toRuDate(today())} ${new Date().toTimeString().slice(0, 5)}`,
  };
  let refusal = null;
  await (reply.id ? api("PUT", `${url}/${reply.id}`, { body }) : api("POST", url, { body })).catch(e => (refusal = e));
  try {
    // верим не ответу на запрос, а тому, что теперь лежит у работы
    const read = async () => {
      const row = (await readPupilHomeworks([reply.entry])).find(r => String(r.student_id) === String(reply.sid));
      return row ? replyOf(row) : null;
    };
    const now = await readBack("ответ на работу", read, x => !!x && x.text === text, refusal);
    if (!now || now.text !== text) {
      throw refusal || new MeshError("в МЭШ его не видно");
    }
    Object.assign(reply, now);
    delete state.replies[replyKey(reply)];
    state.message = { t: `✓ ${name} — ответ на работу отправлен` };
  } catch (e) {
    state.message = { bad: 1, diag: 1, t: `${name}, ответ не отправился: ${e.message}. Текст остался в поле.` };
  }
  state.busy = false;
  render();
}

/** Поле ответа под работой. */
function replyField(work) {
  const { reply, name } = work;
  if (!reply.answerId) {
    return el("div", { className: "s" }, "Ответить нельзя: ученик не написал текст, а МЭШ отвечает только на него.");
  }
  const text = state.replies[replyKey(reply)] ?? reply.text;
  const isSame = value => !value.trim() || value.trim() === reply.text;
  const send = el(
    "button",
    { disabled: state.busy || isSame(text), onclick: () => sendReply(work) },
    reply.text ? (isSame(text) ? "Ответ отправлен" : "Обновить ответ") : "Ответить",
  );
  return el(
    "div",
    { className: "reply" },
    el("textarea", {
      className: "keepf",
      rows: 2,
      "aria-label": `Ответ на работу: ${name}`,
      placeholder: "Ответ на работу, отметка не нужна",
      value: text,
      disabled: state.busy,
      oninput: e => {
        lastTouchAt = Date.now();
        state.replies = { ...state.replies, [replyKey(reply)]: e.target.value };
        send.disabled = isSame(e.target.value);
        send.textContent = reply.text ? "Обновить ответ" : "Ответить";
      },
    }),
    send,
  );
}

// ===== src/page/homework/results-access.js =====
/**
 * Вход в раздел МЭШ с баллами ЦДЗ. Он отдельный от журнала: на обычные наши заголовки отвечает 401, хотя вход действует.
 *
 * Как правильно, узнаём у самого МЭШ: он обращается туда на странице «Проверка задания». Заголовки держим только
 * в памяти, а в настройках помним не значения, а способ: «такой же, как в журнале», «ключ без слова Bearer».
 * Пока не видели, пробуем несколько обычных способов; это чтение, поэтому попытка ничего не меняет.
 */

const RESULTS_API = "/api/lrs/v2/bulk/results";

const resultsHeaders = {}; // как у МЭШ, только в памяти
let resultsWay = null; // способ, который сработал в этой вкладке
let resultsLearnTimer = null;

const isAccessRefusal = e => e.status === 401 || e.status === 403;
const bareToken = () => String(authHeaders.authorization || "").replace(/^Bearer\s+/i, "");

/** Способ вместо значения: ключ входа в настройки и отчёт попадать не должен. "?" — значение только в памяти. */
function describeHeader(k, v) {
  const same = Object.keys(authHeaders).find(name => authHeaders[name] === v);
  if (same) {
    return { of: same };
  }
  return v === bareToken() ? { of: "token" } : /^(x-mes-|profile-|aid$)/.test(k) ? { v } : "?";
}

/** Заголовок запроса самого МЭШ к этому разделу. */
function noteResultsHeader(k, v) {
  if (!v || /^(accept|content-type)$/.test(k)) {
    return;
  }
  resultsHeaders[k] = String(v);
  clearTimeout(resultsLearnTimer);
  resultsLearnTimer = setTimeout(() => {
    const recipe = Object.fromEntries(
      Object.entries(resultsHeaders).map(([name, x]) => [name, describeHeader(name, x)]),
    );
    const o = settings.get();
    if (isLoggedIn() && JSON.stringify(o.resultsAccess) !== JSON.stringify(recipe)) {
      o.resultsAccess = recipe;
      settings.set(o);
    }
    resultsWay = null;
    digitalNotes.err && !(worksBook && worksBook.p) && loadWorks(); // теперь знаем, как, — читаем сразу
  }, 400);
}

/** Заголовки по запомненному способу или null, если чего-то не хватает. */
function headersFromRecipe() {
  const recipe = settings.get().resultsAccess;
  if (!recipe) {
    return null;
  }
  const out = {};
  for (const [k, x] of Object.entries(recipe)) {
    const v = x === "?" ? resultsHeaders[k] : x.v || (x.of === "token" ? bareToken() : authHeaders[x.of]);
    if (!v) {
      return null;
    }
    out[k] = v;
  }
  return out;
}

/** Способы по порядку. На настоящем МЭШ подошёл «дз»: раздел домашних заданий, а на «журнал» пришло 401 (29.12.2026). */
function resultsWays() {
  const { authorization, ...rest } = authHeaders;
  const seen = Object.keys(resultsHeaders).length ? { ...resultsHeaders } : headersFromRecipe();
  return [
    ["как МЭШ", seen],
    ["дз", { ...authHeaders, "x-mes-subsystem": "teacherweb" }],
    ["журнал", { ...authHeaders, "x-mes-subsystem": "journalw" }],
    ["браузер", { ...rest, "x-mes-subsystem": "teacherweb" }],
    ["только ключ", { authorization }],
  ].filter(([, headers]) => headers);
}

/** Запрос баллов. Отказали во входе — следующий способ; сработавший остаётся до перезагрузки страницы. */
async function askResults(o) {
  const all = resultsWays();
  const known = all.filter(([name]) => name === resultsWay);
  digitalNotes.tries = known.length ? digitalNotes.tries : [];
  let refusal = null;
  for (const [name, only] of known.length ? known : all) {
    try {
      const d = await api("POST", RESULTS_API, { ...o, only });
      resultsWay = name;
      digitalNotes.way = name;
      return d;
    } catch (e) {
      if (!isAccessRefusal(e)) {
        throw e;
      }
      refusal = e;
      digitalNotes.tries.push({ way: name, status: e.status });
    }
  }
  resultsWay = null;
  // названия заголовков без значений: по ним видно, чего не хватает
  digitalNotes.names = settings.get().resultsAccess || null;
  throw new MeshError(
    "раздел МЭШ с баллами меня не пустил. Открой в МЭШ проверку любого ЦДЗ, где видны баллы: я запомню, как он туда входит, и прочитаю сама",
    refusal.status,
  );
}

// ===== src/page/homework/digital-results.js =====
/**
 * ЦДЗ: кто сделал, на сколько баллов и какие отметки уже стоят. Только чтение, запись — в digital-marks.js.
 * Баллы берём там же, где окно «Выполнение задания учеником» в МЭШ. Ученика узнаём по номеру человека, не по имени.
 */

const DIGITAL_BEFORE = 10; // за сколько прошедших дней смотреть; дальше МЭШ обычно закрывает журнал

/** [{ key, gid, day, entries, pupils, materials, byPerson, lesson, form, stands }] */
let digitalBook = [];

const digitalNotes = {}; // для отчёта
const digitalKey = (gid, day) => gid + "|" + day;

const DIGITAL_DEFAULTS = {
  five: 81,
  four: 61,
  three: 31,
  two: false,
  pick: "best",
  missing: "НВ",
  mode: "marks",
};
const digitalSettings = () => ({ ...DIGITAL_DEFAULTS, ...settings.get().cdz });

function saveDigitalSettings(change) {
  const o = settings.get();
  o.cdz = { ...o.cdz, ...change };
  settings.set(o);
}

/** Правила для этого задания: как обычно, но «отметками» или «См и НВ» можно выбрать для каждого своё. */
function digitalRules(x) {
  const o = digitalSettings();
  return { ...o, mode: (o.modes || {})[x.key] || o.mode };
}

const isDigitalForm = f => /цифров.*домашн/i.test(f.name);

/** Попытки по этим заданиям, страницами по 20, как просит сам МЭШ. */
async function readAttemptsOf(entryIds) {
  const rows = [];
  for (let page = 0; page < 40; page++) {
    const d = await askResults({
      q: { page, size: 20 },
      body: { results: entryIds.map(id => ({ work_id: String(id), work_type: 1 })) },
    });
    rows.push(...((d && d.content) || []));
    if (!d || d.last !== false) {
      break;
    }
  }
  return rows;
}

/** Все попытки, по десять заданий. МЭШ отказал на десятке — спрашиваем по одному: одно плохое не прячет остальные. */
async function readAttempts(entryIds) {
  const rows = [];
  for (let k = 0; k < entryIds.length; k += 10) {
    const ids = entryIds.slice(k, k + 10);
    try {
      rows.push(...(await readAttemptsOf(ids)));
    } catch (e) {
      if (e.status === 401 || e.status === 403) {
        throw e; // дело во входе, а не в задании
      }
      for (const id of ids) {
        try {
          rows.push(...(await readAttemptsOf([id])));
        } catch (one) {
          digitalNotes.err = one.message;
        }
      }
    }
  }
  return rows;
}

/** Отметки урока в столбце ЦДЗ, вместе с НВ и См: ученик → последняя { id, v }. */
async function readDigitalMarks(lessonId, formId) {
  const by = {};
  const rows = asList(
    await api("GET", CORE_API + "/marks", {
      q: {
        control_form_id: formId,
        schedule_lesson_id: lessonId,
        with_non_numeric_entries: true,
        page: 1,
        per_page: 300,
      },
    }),
  );
  rows
    .filter(
      m =>
        m.deleted_by == null &&
        m.student_profile_id &&
        String(m.control_form_id) === String(formId) &&
        String(m.schedule_lesson_id) === String(lessonId),
    )
    .sort((a, b) => a.id - b.id)
    .forEach(m => {
      by[m.student_profile_id] = { id: m.id, v: String(m.name), raw: m };
    });
  return by;
}

/** Урок с темой и видами работ, даже если открыт другой день. */
async function lessonForDigital(gid, day) {
  const known = lessonOn(gid, day);
  if (!known) {
    return null;
  }
  const items = await loadSchedule({ ids: known.id, with_lesson_info: true, with_course_calendar_info: true });
  const lesson = lessonsFromSchedule(items.filter(i => String(i.id) === String(known.id)))[0];
  if (lesson) {
    lesson.raw2 = lesson.raw; // тему ищем в этом ответе, а не в расписании открытого дня
  }
  return lesson || state.lessons.find(l => String(l.id) === String(known.id)) || null; // отдельно урок не отдали — берём открытый
}

/** homeworks — ответ МЭШ со всеми ДЗ своих групп, opened — день, открытый в начале чтения: сейчас может быть уже другой. */
async function loadDigital(homeworks, opened) {
  const from = shiftDay(today(), -DIGITAL_BEFORE);
  const to = shiftDay(today(), WORKS_AFTER);
  const byKey = new Map();
  for (const w of withoutDeleted(homeworks)) {
    const day = core.isoDate(w.date_prepared_for);
    const entries = withoutDeleted(w.homework_entries).filter(isDigitalEntry);
    if (!day || !entries.length || (day !== opened && (day < from || day > to))) {
      continue;
    }
    const key = digitalKey(w.group_id, day);
    const x = byKey.get(key) || { key, gid: w.group_id, day, entries: [], pupils: new Set() };
    entries.forEach(e => {
      x.entries.push(String(e.id));
      (e.student_ids || []).forEach(id => x.pupils.add(String(id)));
    });
    byKey.set(key, x);
  }
  const list = [...byKey.values()];
  digitalNotes.err = null;
  const rows = list.length ? await readAttempts(list.flatMap(x => x.entries)) : [];
  const next = [];
  let failed = 0;
  for (const x of list) {
    const byPerson = {};
    const materials = new Map();
    for (const r of rows) {
      const c = r.context || {};
      if (!x.entries.includes(String(c.work_id))) {
        continue;
      }
      const material = `${c.work_id}|${c.material_id || r.activity_id}`;
      const person = r.actual_person_id || c.person_id;
      const scale = +r.recommended_mark_scale || 0;
      materials.set(material, { id: material, scale: Math.max(scale, (materials.get(material) || {}).scale || 0) });
      (byPerson[person] = byPerson[person] || []).push({
        material,
        points: +r.recommended_mark || 0,
        scale,
        at: r.started_at,
        final: r.final !== false,
      });
    }
    try {
      const known = digitalBook.find(o => o.key === x.key);
      const lesson = known ? known.lesson : await lessonForDigital(x.gid, x.day);
      if (!lesson || lesson.given) {
        continue;
      }
      rosters[x.gid] = rosters[x.gid] || (await loadRoster(x.gid));
      const form = (await loadWorkForms(lesson)).find(isDigitalForm) || null;
      const stands = form ? await readDigitalMarks(lesson.id, form.id) : {};
      next.push({ ...x, byPerson, materials: [...materials.values()], lesson, form, stands });
    } catch (e) {
      failed++;
      digitalNotes.err = e.message;
      next.push(...digitalBook.filter(o => o.key === x.key));
    }
  }
  digitalBook = next;
  Object.assign(digitalNotes, {
    homeworks: list.length,
    attempts: rows.length,
    shown: next.length,
    failed,
    forms: next.filter(x => x.form).length,
  });
}

/** ЦДЗ этого урока или null. */
function digitalOf(L) {
  if (L.given) {
    return null;
  }
  ensureWorks();
  return digitalBook.find(x => x.key === digitalKey(L.groupId, dayOfLesson(L))) || null;
}

const isDigitalLessonOver = x => x.day < today() || (x.day === today() && core.mins(x.lesson.end) <= minuteNow());

// ===== src/page/homework/digital-marks.js =====
/**
 * ЦДЗ: поставить отметки. Перед записью перечитываем журнал и чужое не трогаем, после записи проверяем каждую.
 * НВ и См программа раньше не ставила, поэтому первую такую проверяем и только потом отправляем остальные.
 */

/**
 * Поставить одну в столбец form. Возвращает { id } новой отметки или бросает ошибку.
 * replaces — отметка, вместо которой ставим; noComment — МЭШ не сохранил комментарий.
 */
async function placeDigitalMark({ lesson, form, theme, pupil, v, replaces, comment = "" }) {
  const before = await readDigitalMarks(lesson.id, form.id);
  const now = before[pupil.id];
  if (now && (!replaces || now.id !== replaces.id)) {
    return { skipped: true };
  }
  let refusal = null;
  try {
    await api("POST", CORE_API + "/marks", {
      body: markBody({ lid: lesson.id, sid: pupil.id, v, form: form.id, gs: form.gs, theme, comment }),
    });
  } catch (e) {
    refusal = e;
  }
  const isNew = by => !!by[pupil.id] && (!now || by[pupil.id].id !== now.id);
  const after = await readBack("отметка на «Проверить»", () => readDigitalMarks(lesson.id, form.id), isNew, refusal);
  if (!isNew(after)) {
    throw refusal || new MeshError("МЭШ принял, но в журнале её нет");
  }
  const placed = after[pupil.id];
  if (placed.v !== v) {
    await api("DELETE", `${CORE_API}/marks/${placed.id}`).catch(() => {});
    throw new MeshError(`МЭШ записал «${placed.v}» вместо «${v}», я её убрала`);
  }
  if (replaces) {
    await api("DELETE", `${CORE_API}/marks/${replaces.id}`).catch(() => {});
  }
  return { id: placed.id, noComment: !!comment && String(placed.raw.comment || "").trim() !== comment };
}

/** Поставить всем из rows — [{ pupil, target, stands, comment, seen }], seen — ещё и «См» в ЦДЗ. isAuto — ушло само по расписанию. */
async function placeDigital(x, rows, isAuto) {
  if (state.busy || state.loading || !rows.length) {
    return null;
  }
  state.busy = true;
  state.message = null;
  render();
  const what = `${x.title || "ЦДЗ"} ${classLabel(x.lesson.group)}`;
  const done = [];
  const bad = [];
  const undone = [];
  const placed = []; // чей выбор больше не нужен
  const noComment = [];
  let seenCount = 0;
  let seenRefusal = null; // «См» МЭШ не принял: отметки ставим дальше, «См» больше не шлём
  const refused = new Set(); // НВ или См, которую МЭШ не принял: остальным её не отправляем
  const go = async () => {
    await allWritesDone();
    const prepared = await prepareLesson(x.lesson);
    if (!x.form) {
      throw new MeshError("не выбрано, за что отметка");
    }
    if (!prepared.theme) {
      throw new MeshError("в расписании МЭШ не указана тема урока. Поставь одну отметку в самом МЭШ, потом повтори");
    }
    for (const [k, r] of rows.entries()) {
      state.progressText = `Ставлю ${k + 1} из ${rows.length}…`;
      render();
      if (refused.has(r.target)) {
        bad.push(r.pupil.name);
        continue;
      }
      try {
        const same = { lesson: x.lesson, theme: prepared.theme, pupil: r.pupil };
        const one = await placeDigitalMark({
          ...same,
          form: x.form,
          v: r.target,
          replaces: r.stands,
          comment: r.comment,
        });
        placed.push(rowKey(x, r.pupil));
        if (one.skipped) {
          continue; // отметка появилась, пока мы собирались
        }
        done.push(one.id);
        one.noComment && noComment.push(r.pupil.name);
        r.stands && undone.push({ ...r.stands, sid: r.pupil.id });
        if (r.seen && !seenRefusal) {
          try {
            const mark = await placeDigitalMark({ ...same, form: x.seenForm, v: "См" });
            mark.skipped || (done.push(mark.id), seenCount++);
          } catch (e) {
            seenRefusal = e;
          }
        }
        const o = digitalSettings();
        (o.ok || {})[r.target] || saveDigitalSettings({ ok: { ...o.ok, [r.target]: 1 } });
      } catch (e) {
        bad.push(`${r.pupil.name}: ${e.message}`);
        if (e.status === 401 || e.status === 0) {
          throw e;
        }
        /^(НВ|См)$/.test(r.target) && refused.add(r.target);
      }
    }
  };
  let failure = null;
  try {
    await (navigator.locks ? navigator.locks.request("meshHelperDigital", go) : go());
  } catch (e) {
    failure = e;
  }
  try {
    for (const o of digitalBook.filter(b => b.lesson.id === x.lesson.id && b.form)) {
      o.stands = await readDigitalMarks(o.lesson.id, o.form.id); // x на экране — копия
    }
    if (lessonById(x.lesson.id)) {
      await loadMarks(x.lesson.id);
    }
  } catch {}
  if (done.length) {
    state.undoStack.push({
      lid: x.lesson.id,
      ids: done,
      marks: undone
        .filter(m => themeIdIn(m.raw))
        .map(m => ({
          lid: x.lesson.id,
          sid: m.sid,
          v: m.v,
          form: x.form.id,
          gs: x.form.gs,
          theme: themeIdIn(m.raw),
          comment: m.raw.comment,
        })),
      t: `${what}, отметок: ${done.length - seenCount}`,
    });
  }
  forgetChoices(placed);
  state.busy = false;
  state.progressText = null;
  const wasWord = [...refused].join(" и ");
  state.message = {
    bad: !!failure || bad.length > 0,
    warn: !!seenRefusal || noComment.length > 0,
    diag: !!failure || bad.length > 0 || !!seenRefusal,
    reload: done.length > 0,
    t:
      [
        done.length > 0 &&
          `✓ ${what}: ${isAuto ? "поставила автоматически" : "поставлено"} ${done.length - seenCount}` +
            (seenCount ? `, См в ЦДЗ: ${seenCount}` : ""),
        seenRefusal &&
          `См в ЦДЗ МЭШ от меня не принял: ${seenRefusal.message}. Отметки стоят. Поставь одну См в самом МЭШ, я запомню, как он это делает.`,
        noComment.length > 0 && `Комментарий МЭШ не сохранил: ${noComment.join(", ")}.`,
        failure && `${what}: ${failure.message}.`,
        wasWord
          ? `${wasWord} МЭШ от меня не принял, остальным не отправляла. Поставь одну в самом МЭШ, я запомню, как он это делает. (${bad[0]})`
          : bad.length > 0 && `Не поставилось: ${bad.join("; ")}`,
      ]
        .filter(Boolean)
        .join("\n") || "Всё уже стоит в журнале.",
  };
  render();
  return { done: done.length, bad: bad.length, failure };
}

const nowText = () => `${today()} ${pad2(Math.floor(minuteNow() / 60))}:${pad2(minuteNow() % 60)}`;

/** Правило автоматической постановки из настроек; null — только кнопкой. */
function digitalAutoRule() {
  const { auto } = digitalSettings();
  return auto && auto.kind !== "no" ? { ...auto, kind: auto.kind === "week" ? "days" : auto.kind } : null;
}

/** Когда это ЦДЗ проверится само, или null. Заданные к урокам до включения не трогаем. */
function digitalAutoAt(x) {
  const rule = digitalAutoRule();
  const o = digitalSettings();
  return rule && x.day >= (o.since || "9999") && !(o.done || {})[x.key]
    ? core.digitalDue(rule, x.day, core.mins(x.lesson.end))
    : null;
}

let digitalAutoRunning = false;

/** Проверка раз в полминуты: пора ли ставить автоматически. */
async function autoPlaceDigital() {
  if (
    digitalAutoRunning ||
    !digitalAutoRule() ||
    !isLoggedIn() ||
    sessionEnded ||
    state.busy ||
    state.loading ||
    state.plan ||
    pendingClicks.size ||
    Date.now() - lastTouchAt < 60000
  ) {
    return;
  }
  ensureWorks();
  const isDue = x => (at => !!at && at <= nowText())(digitalAutoAt(x));
  if (!digitalBook.some(isDue)) {
    return;
  }
  digitalAutoRunning = true;
  try {
    await loadWorks(); // баллы могли измениться
    for (const x of digitalBook.filter(isDue)) {
      const { ok = {}, done = {} } = digitalSettings();
      // то, что ещё ни разу не ставили кнопкой, автоматически не отправляем
      const rows = rowsToSend(x).filter(r => !r.stands && !r.isChosen && ok[r.target]);
      const recent = Object.keys(done).filter(k => k.split("|")[1] >= shiftDay(today(), -30));
      saveDigitalSettings({ done: { ...Object.fromEntries(recent.map(k => [k, 1])), [x.key]: 1 } }); // сама — один раз
      if (rows.length) {
        await placeDigital(x, rows, true);
      }
    }
  } catch {
  } finally {
    digitalAutoRunning = false;
  }
}

/** Как МЭШ сам записывает НВ и См: запоминаем вид запроса, без ученика и урока. */
function learnWordMark(body) {
  try {
    const b = JSON.parse(body);
    const origins = b.grade_origins || [];
    const v = origins[0] && String(origins[0].grade_origin);
    if (/^(НВ|См)$/.test(v || "")) {
      const { grade_origins, mark_type_id, grade_system_type } = b;
      const o = settings.get();
      o.wordMarks = { ...o.wordMarks, [v]: { grade_origins, mark_type_id, grade_system_type } };
      settings.set(o);
    }
  } catch {}
}

// ===== src/page/homework/digital-settings.js =====
/**
 * Раздел настроек «ЦДЗ»: проценты, попытки, что ставить и когда ставить автоматически.
 */

const WEEK_DAYS = [
  [1, "пн"],
  [2, "вт"],
  [3, "ср"],
  [4, "чт"],
  [5, "пт"],
  [6, "сб"],
  [0, "вс"],
];

const digitalSummary = () => {
  const o = digitalSettings();
  return `5 от ${o.five}%, ${digitalAutoRule() ? "ставлю автоматически" : "ставлю кнопкой"}`;
};

/** Раздел настроек «ЦДЗ». */
function digitalSettingsCard() {
  const o = digitalSettings();
  const auto = o.auto || { kind: "no" };
  const save = change => {
    saveDigitalSettings(change);
    render();
  };
  const saveAuto = change => {
    const next = { time: "18:00", after: 1, ...auto, ...change };
    save({ auto: next, ...(auto.kind === "no" && next.kind !== "no" ? { since: today() } : {}) });
  };
  const line = (text, control) =>
    el("div", { className: "row", style: "flex-wrap:nowrap" }, el("span", { style: "flex:1" }, text), control);
  const choose = (options, value, onPick, label, isFull) => {
    const list = selectBox(options, value, onPick, label);
    list.classList.add(...(isFull ? ["full"] : ["tm", "wide"]));
    return list;
  };
  const percent = (key, mark) =>
    line(
      `${mark} — от, %`,
      el("input", {
        type: "number",
        min: 1,
        max: 100,
        className: "spare tm",
        "aria-label": `Процентов на ${mark}`,
        value: o[key],
        onchange: e => {
          const next = { five: o.five, four: o.four, three: o.three, [key]: Math.round(+e.target.value) };
          const isOk = next.five <= 100 && next.five > next.four && next.four > next.three && next.three > 0;
          state.message = isOk
            ? null
            : { bad: 1, t: "Проценты должны идти по убыванию: на 5 больше, чем на 4, на 4 больше, чем на 3." };
          isOk ? save({ [key]: next[key] }) : render();
        },
        onblur: () => setTimeout(render, 0),
      }),
    );
  const times = Array.from({ length: 31 }, (_, k) => pad2(8 + Math.floor(k / 2)) + ":" + (k % 2 ? "30" : "00"));
  const time = () =>
    choose(
      times.map(t => [t, t]),
      auto.time || "18:00",
      t => saveAuto({ time: t }),
      "Во сколько ставить за ЦДЗ",
    );
  const days = (from, isMany) =>
    el(
      "div",
      { className: "cols" },
      from.map(([n, text]) => {
        const on = (auto.days || []).includes(n);
        return el(
          "button",
          {
            className: on ? "sel" : "",
            "aria-pressed": String(on),
            onclick: () => {
              const next = !isMany ? [n] : on ? auto.days.filter(d => d !== n) : [...(auto.days || []), n];
              next.length && saveAuto({ days: next });
            },
          },
          text,
        );
      }),
    );
  const isOwn = auto.kind === "after" || auto.kind === "days";
  const kind = isOwn ? "own" : auto.kind;
  const due = kind !== "no" && core.digitalDue(digitalAutoRule(), today(), 15 * 60);
  return [
    percent("five", "5"),
    percent("four", "4"),
    percent("three", "3"),
    settingsCheckbox(!o.two, "За тест вместо 2 ставить НВ, «не выполнено»", (all, on) => {
      all.cdz = { ...all.cdz, two: !on };
    }),
    line(
      "Если проходил несколько раз",
      choose(
        [
          ["best", "лучшая"],
          ["last", "последняя"],
        ],
        o.pick,
        pick => save({ pick }),
        "Какая попытка ЦДЗ в счёт",
      ),
    ),
    line(
      "Кто не сделал",
      choose(
        [
          ["НВ", "НВ"],
          ["", "не ставить"],
        ],
        o.missing,
        missing => save({ missing }),
        "Что ставить, если ЦДЗ не сделано",
      ),
    ),
    line(
      "Обычно ставлю",
      choose(
        [
          ["marks", "отметки"],
          ["seen", "См и НВ"],
        ],
        o.mode,
        mode => save({ mode }),
        "Что обычно ставить за ЦДЗ",
      ),
    ),
    el("b", {}, "Ставить автоматически"),
    choose(
      [
        ["no", "нет, только кнопкой"],
        ["lesson", "после урока, к которому задано"],
        ["week", "раз в неделю"],
        ["own", "свой вариант…"],
      ],
      kind,
      v =>
        saveAuto(
          v === "week" ? { kind: "week", days: [0] } : v === "own" ? { kind: "after", days: [3, 6] } : { kind: v },
        ),
      "Когда ставить за ЦДЗ автоматически",
      true,
    ),
    isOwn &&
      choose(
        [
          ["after", "через несколько дней после урока"],
          ["days", "по дням недели"],
        ],
        auto.kind,
        v => saveAuto({ kind: v }),
        "Свой вариант для ЦДЗ",
        true,
      ),
    kind === "week" && days(WEEK_DAYS.slice(4)),
    auto.kind === "days" && days(WEEK_DAYS, true),
    auto.kind === "after" &&
      line(
        "Дней после урока",
        choose(
          [1, 2, 3, 4, 5, 6, 7].map(n => [String(n), String(n)]),
          String(auto.after || 1),
          n => saveAuto({ after: +n }),
          "Через сколько дней после урока",
        ),
      ),
    (kind === "week" || isOwn) && line("Во сколько", time()),
    due &&
      el(
        "div",
        { className: "s" },
        `За ЦДЗ к сегодняшнему уроку поставлю ${dayShort(due.slice(0, 10))} в ${due.slice(11)}. Вкладка МЭШ должна быть открыта, иначе — когда откроешь.`,
      ),
    kind !== "no" &&
      el(
        "div",
        { className: "s" },
        "Уже стоящие не меняю. НВ, См и каждую отметку сначала один раз поставь кнопкой: автоматически ставлю только то, что уже получалось.",
      ),
  ];
}

// ===== src/page/homework/check-rows.js =====
/**
 * «Проверить»: что сделал каждый к этому уроку и какую отметку поставить.
 *
 * Столбец проверки: { id: "digital" | "photo", key, gid, day, lesson, form, stands, … }.
 * "digital" — столбец ЦДЗ, отметки за тест. "photo" — столбец для присланных работ, обычно ДЗ. За работу уходят две
 * записи: отметка в этот столбец и «См» в ЦДЗ (seenForm), чтобы и в МЭШ было видно, что работу посмотрели.
 */

const checkKey = L => L.groupId + "|" + dayOfLesson(L);
const isCheckOpen = L => state.checkOpen === checkKey(L) && (!state.checkIfAny || !!checkParts(L));

const formsOfLesson = L => (state.lessonSetup && state.lessonSetup.lid === L.id && state.lessonSetup.forms) || [];

const isHomeworkForm = f => /домашн/i.test(f.name) && !isDigitalForm(f);

/** Столбец для присланных работ: выбранный по этому предмету, а сначала ДЗ. */
function photoForm(L) {
  const forms = formsOfLesson(L);
  const name = (settings.get().worksColumn || {})[L.subjectId];
  const usual = forms.find(f => /^домашн(ее задание|яя работа)$/i.test(f.name)) || forms.find(isHomeworkForm);
  return forms.find(f => f.name === name) || usual || forms.find(isDigitalForm) || forms[0] || null;
}

/** Что стоит в столбце на открытом уроке: ученик → последняя { id, v, raw }. */
function standsInForm(L, form) {
  const by = {};
  for (const [sid, list] of Object.entries(state.marks[L.id] || {})) {
    const m = list.filter(x => form && x.form === form.id && !x.until).sort((a, b) => b.id - a.id)[0];
    if (m) {
      by[sid] = { id: m.id, v: m.v, raw: (seenMarksByLesson[L.id] || []).find(x => x.id === m.id) || {} };
    }
  }
  return by;
}

/** Задано ли к этому уроку ЦДЗ, по списку ДЗ из МЭШ. */
const isDigitalGiven = L =>
  allHomeworks.some(
    w =>
      String(w.group_id) === String(L.groupId) &&
      core.isoDate(w.date_prepared_for) === dayOfLesson(L) &&
      withoutDeleted(w.homework_entries).some(isDigitalEntry),
  );

/**
 * Столбец ЦДЗ без баллов: МЭШ их не отдал, но отметки уже стоят. Проверенное учитель должен видеть всегда.
 * Одни «См» не в счёт: их ставим за фото обычного ДЗ.
 */
function digitalFromJournal(L, form) {
  const stands = standsInForm(L, form);
  const isMarked = Object.values(stands).some(m => m.v !== "См");
  return form && (isMarked || isDigitalGiven(L))
    ? {
        key: checkKey(L),
        gid: L.groupId,
        day: dayOfLesson(L),
        lesson: L,
        form,
        stands,
        pupils: new Set(),
        byPerson: {},
        materials: [],
        isBare: true,
      }
    : null;
}

/** Столбцы проверки открытого урока или null, если проверять нечего и ничего не проверено. */
function checkParts(L) {
  if (L.given) {
    return null;
  }
  const works = worksOf(L);
  const seenForm = formsOfLesson(L).find(isDigitalForm) || null;
  const digital = digitalOf(L) || digitalFromJournal(L, seenForm);
  const form = photoForm(L);
  const isMarked = !!form && isHomeworkForm(form) && Object.keys(standsInForm(L, form)).length > 0;
  if (!digital && !works && !isMarked) {
    return null;
  }
  const isSame = !!digital && !!works && !!form && !!digital.form && form.id === digital.form.id; // работы тоже отмечает в ЦДЗ
  const parts = digital ? [{ ...digital, id: "digital", title: "ЦДЗ", isSame }] : [];
  if ((works && !isSame) || isMarked) {
    const isOther = !!seenForm && !!form && seenForm.id !== form.id;
    parts.push({
      id: "photo",
      title: form ? shortFormName(form, [form, seenForm].filter(Boolean)) : "ДЗ",
      key: checkKey(L) + "|photo",
      gid: L.groupId,
      day: dayOfLesson(L),
      lesson: L,
      form,
      stands: standsInForm(L, form),
      pupils: new Set(),
      byPerson: digital ? digital.byPerson : {},
      materials: digital ? digital.materials : [],
      digital,
      seenForm: isOther ? seenForm : null,
      seenStands: isOther ? standsInForm(L, seenForm) : {},
    });
  }
  return parts;
}

/** Столбец, куда идут отметки за присланные работы. */
const worksPart = parts => parts.find(p => p.id === "photo") || parts.find(p => p.isSame) || parts[0];

const rowKey = (x, pupil) => x.key + "|" + pupil.id;

/**
 * Строки учеников: { pupil, result, tries, started, isMissing, work, stands, should, late, target, isChosen, isUnseen,
 * comment, isNew, seen }.
 * should — что выходит по правилам, target — что уйдёт в МЭШ, isNew — уйдёт по кнопке «Поставить».
 * isUnseen — работу прислал, а её ещё не открывали. seen — вместе с отметкой уйдёт «См» в ЦДЗ.
 */
function checkRows(x) {
  if (x.id === "registry") {
    return registryRows(x); // работы из реестра фото, см. photo-works
  }
  const isPhoto = x.id === "photo";
  const test = isPhoto ? x.digital : x;
  const rules = test ? digitalRules(test) : digitalSettings();
  const isOver = !!test && isDigitalLessonOver(test);
  const works = worksAt(x.gid, x.day) || { sent: [], digital: [] };
  const of = (list, pupil) => list.find(w => String(w.sid) === String(pupil.id)) || null;
  return (rosters[x.gid] || [])
    .filter(s => !x.pupils.size || x.pupils.has(String(s.id)))
    .map(pupil => {
      const all = x.byPerson[pupil.personId] || [];
      const tries = all.filter(a => a.final);
      const result = core.digitalResult(tries, x.materials, rules.pick);
      const work = of(works.sent, pupil);
      const own = isPhoto || x.isSame ? work : of(works.digital, pupil); // фото отдельного задания тест не задерживает
      const stands = x.stands[pupil.id] || null;
      const started = !tries.length && all.length > 0;
      const isGiven = !!test && !test.isBare && (!test.pupils.size || test.pupils.has(String(pupil.id)));
      // прислал фото, а тест не прошёл: решает учитель
      const isMissing = isGiven && !result && !started && isOver && !of(works.digital, pupil);
      const byTest = result || isMissing ? core.digitalMark(result, rules) : null;
      const should = isPhoto ? null : byTest;
      const late = !!stands && stands.v === "НВ" && !!result && !!should && should !== "НВ";
      const chosen = state.checkChoice[rowKey(x, pupil)];
      const isChosen = chosen !== undefined;
      const isUnseen = !!own && !stands && !isChosen && !isWorkSeen(own);
      const said = stands ? String((stands.raw || {}).comment || "").trim() : "";
      const typed = state.checkComment[rowKey(x, pupil)];
      const comment = typed === undefined ? said : typed.trim();
      const target = isChosen
        ? chosen || null
        : stands
          ? comment === said
            ? null
            : stands.v // отметка та же, поменялся комментарий
          : isUnseen
            ? null
            : should;
      const isNew = !!target && (target !== (stands || {}).v || comment !== said);
      // за тест своя отметка: она и покажет, что задание проверено
      const seen = isPhoto && !!x.seenForm && !!work && !x.seenStands[pupil.id] && !byTest;
      return {
        pupil,
        result,
        tries,
        started,
        isMissing,
        work,
        stands,
        should,
        late,
        target,
        isChosen,
        isUnseen,
        comment,
        isNew,
        seen,
      };
    });
}

/** Кто ничего не сдал: в ЦДЗ — ни теста, ни фото, в ДЗ — ни фото, ни ответа. null — судить не по чему. */
function absentRows(x, rows) {
  const isKnown = x.id === "digital" ? !x.isBare : rows.some(r => r.work);
  const list = rows.filter(r => !r.work && (x.id === "photo" || !r.result));
  return isKnown && list.length && list.length < rows.length ? list : null;
}

/** Что уйдёт в МЭШ по кнопке. Работы, которые ещё не открывали, сюда не попадают. */
const rowsToSend = x => checkRows(x).filter(r => r.isNew);

/** Кто ждёт учителя: отметка предложена, выбрана или работу ещё не смотрели. */
const waitingRows = x => checkRows(x).filter(r => r.isUnseen || (x.day <= today() && (r.late || r.isNew)));

/** Выбрать отметку. Она останется здесь, пока не нажмут «Поставить». */
function chooseMark(x, row, v) {
  const key = rowKey(x, row.pupil);
  const next = { ...state.checkChoice };
  if (row.stands && row.stands.v === v) {
    delete next[key]; // это уже стоит
  } else {
    next[key] = v;
  }
  state.checkChoice = next;
  lastTouchAt = Date.now();
  x.id === "registry" && keepRegistryChoice(key);
}

/** Забыть выбранное и написанное: ушло в МЭШ или поменяли столбец. */
function forgetChoices(keys) {
  const without = o => Object.fromEntries(Object.entries(o).filter(([k]) => !keys.includes(k)));
  state.checkChoice = without(state.checkChoice);
  state.checkComment = without(state.checkComment);
}

// ===== src/page/homework/check-screen.js =====
/**
 * Экран «Проверить» в уроке: столбцы, список учеников с баллами и работами, отметка у каждого и одна кнопка на всех.
 */

const MARK_VALUES = [
  ["5", "5", "5"],
  ["4", "4", "4"],
  ["3", "3", "3"],
  ["2", "2", "2"],
  ["См", "просмотрено", "См"],
  ["НВ", "не выполнено", "НВ"],
  ["", "не ставить", "—"],
];

const isImage = f => /^image\//.test(f.type) || /\.(png|jpe?g|webp|gif|bmp)$/i.test(f.name);

/** Метка урока в списке дня: сколько сделали ЦДЗ и сколько прислали работ. Нажатие открывает урок сразу на «Проверить». */
function checkChip(L) {
  const digital = digitalOf(L);
  const works = worksOf(L);
  if (!digital && !works) {
    return null;
  }
  const done = digital ? checkRows(digital).filter(r => r.result).length : 0;
  return el(
    "span",
    {
      className: "clip",
      title: [
        digital && `ЦДЗ сделали: ${done}`,
        works && `Прислали работы: ${works.sent.length}`,
        "Нажми, чтобы проверить",
      ]
        .filter(Boolean)
        .join(". "),
      onclick: () => {
        state.checkIfAny = false;
        state.checkOpen = checkKey(L); // дальше нажатие дойдёт до строки и откроет урок
      },
    },
    digital && `ЦДЗ ${done}`,
    works && [icon("clip"), String(works.sent.length)],
  );
}

function workSummary(w) {
  const photos = w.files.filter(isImage).length;
  const others = w.files.length - photos;
  return [
    photos > 0 && `${photos} фото`,
    others > 0 && (photos ? `ещё файлов: ${others}` : `файлов: ${others}`),
    w.answer && "ответ",
  ]
    .filter(Boolean)
    .join(", ");
}

const triesText = r =>
  r.tries
    .slice()
    .sort((a, b) => String(b.at).localeCompare(String(a.at)))
    .map(a => `${dayShort(String(a.at).slice(0, 10))}: ${a.points} из ${a.scale}`)
    .join("\n");

const resultText = r =>
  r.result
    ? `${r.result.points}/${r.result.scale} · ${r.result.percent}%`
    : r.started
      ? "не закончил"
      : r.isMissing
        ? r.work
          ? "без теста" // работу прислал, а тест не проходил
          : "не сделал"
        : "";

/** Отметка в строке: пунктир — выбрана или предложена, сплошная — стоит в МЭШ. */
function markPicker(x, r) {
  const { stands, target, isNew } = r;
  const list = selectBox(
    MARK_VALUES.filter(([value]) => value || !stands),
    isNew ? target : stands ? stands.v : "",
    value => {
      chooseMark(x, r, value);
      render();
    },
    `${r.pupil.name}: отметка`,
    null,
    stands ? [4, 2] : [4, 3],
  );
  list.classList.add("dgv", isNew ? "new" : stands ? "stands" : "none", ...(r.comment ? ["noted"] : []));
  list.title =
    (isNew ? "В МЭШ ещё нет" : stands ? "Стоит в МЭШ" : "Не стоит") + (r.comment ? `. Комментарий: ${r.comment}` : "");
  list.disabled = state.busy || !x.form || x.day > today();
  return list;
}

/** Поле комментария на «Проверить». Уйдёт вместе с отметкой. */
const checkCommentField = (x, r) =>
  el("input", {
    type: "text",
    className: "spare keepf",
    "aria-label": `Комментарий: ${r.pupil.name}`,
    placeholder: "Комментарий к отметке",
    value: state.checkComment[rowKey(x, r.pupil)] ?? r.comment,
    disabled: state.busy || x.day > today() || !!r.locked,
    oninput: e => {
      lastTouchAt = Date.now();
      state.checkComment = { ...state.checkComment, [rowKey(x, r.pupil)]: e.target.value };
      x.id === "registry" && keepRegistryChoice(rowKey(x, r.pupil));
    },
    onkeydown: e => /^(Enter|Escape)$/.test(e.key) && !e.isComposing && e.target.blur(),
    // не сразу: нажатие, из-за которого поле потеряло фокус, должно дойти до своей кнопки
    onblur: () => setTimeout(render, 250),
  });

/** Под строкой ученика: ответ, файлы и комментарий. */
function workDetails(x, r, parts) {
  const { work, pupil } = r;
  return el(
    "div",
    { className: "under" },
    work && work.answer && el("div", { className: "said" }, work.answer),
    work &&
      work.files.map((file, n) =>
        el(
          "div",
          { className: "row lh" },
          el("span", { className: "one", style: "flex:1", title: file.name }, "📎 " + (file.name || "файл")),
          isImage(file) && el("button", { onclick: () => openViewer(worksPart(parts), pupil.id, n) }, "Показать"),
          el(
            "button",
            {
              disabled: !!state.worksLoading,
              onclick: () => downloadWorks([{ ...work, files: [file] }], "", () => pupil.name),
            },
            "Скачать",
          ),
        ),
      ),
    work && replyField(work),
    checkCommentField(x, r),
  );
}

/** Значок присланного с числом файлов: нажала — открылось. Синий — ещё не смотрела. */
function workBadge(r, onOpen) {
  const { files } = r.work;
  const isPhoto = files.some(isImage);
  return el(
    "button",
    {
      className: "wk" + (isWorkSeen(r.work) ? "" : " new"),
      "aria-label": `${r.pupil.name}: ${workSummary(r.work)}`,
      title: `${workSummary(r.work)}. Нажми, чтобы посмотреть`,
      onclick: onOpen,
    },
    files.length ? [icon(isPhoto ? "photo" : "clip"), String(files.length)] : "ответ",
  );
}

function checkRow(x, r, no, name, parts) {
  const { work, pupil } = r;
  const open = state.checkPupil === pupil.id;
  const hasPhoto = !!work && work.files.some(isImage);
  const toggle = () => {
    state.checkPupil = open ? null : pupil.id;
    work && !hasPhoto && markWorksSeen([work]); // фото считается просмотренным, когда его показали
    render();
  };
  const show = () => (hasPhoto ? openViewer(worksPart(parts), pupil.id) : toggle());
  return [
    el(
      "div",
      { className: "st ck" },
      el("small", {}, String(no + 1)),
      el(
        "button",
        {
          className: "nm",
          "aria-expanded": String(open),
          title: `${pupil.name}. Нажми: ${work ? "работа и комментарий" : "комментарий к отметке"}`,
          onclick: () => (settings.get().showPhotos && hasPhoto ? show() : toggle()),
        },
        name,
      ),
      r.late && el("em", { className: "vn" }, "досдал"),
      r.tries.length > 1 && el("small", { className: "tries", title: triesText(r) }, `×${r.tries.length}`),
      work && workBadge(r, show),
      el("i", { title: triesText(r) }, resultText(r) || (work ? "" : "—")),
      markPicker(x, r),
    ),
    open && workDetails(x, r, parts),
  ];
}

/** Столбцы: в какой уйдёт отметка. «+» меняет столбец для присланных работ. */
function checkColumns(L, parts, x) {
  const works = worksOf(L);
  return el(
    "div",
    { className: "cols", role: "group", "aria-label": "Столбец для отметок", style: "flex:1" },
    parts.map(p => {
      const isOn = p.id === x.id;
      return el(
        "button",
        {
          className: isOn ? "sel" : "",
          "aria-pressed": String(isOn),
          title: `Отметки в столбец «${(p.form || {}).name || p.title}»`,
          onclick: () => {
            state.checkPart = p.id;
            state.checkPupil = null;
            render();
          },
        },
        p.title,
      );
    }),
    works &&
      el(
        "button",
        {
          className: "plus",
          "aria-label": "Другой столбец для работ",
          title: "Ставить за присланные работы в другой столбец",
          "aria-expanded": String(!!state.checkFormsOpen),
          onclick: () => {
            state.checkFormsOpen = !state.checkFormsOpen;
            render();
          },
        },
        state.checkFormsOpen ? "×" : icon("plus"),
      ),
  );
}

/** Выбор столбца для присланных работ. Запоминается для предмета. */
function checkFormPicker(L, parts) {
  const now = worksPart(parts);
  return el(
    "div",
    { className: "cal", role: "dialog", "aria-label": "Столбец для присланных работ" },
    el("div", { className: "s" }, "За присланные работы ставить в столбец"),
    el(
      "div",
      { className: "cols" },
      formsOfLesson(L).map(f =>
        el(
          "button",
          {
            className: now.form && now.form.id === f.id ? "sel" : "",
            onclick: () => {
              const o = settings.get();
              o.worksColumn = { ...o.worksColumn, [L.subjectId]: f.name };
              settings.set(o);
              const old = checkKey(L) + "|photo|"; // выбранное в прежний столбец в новый не переносим
              forgetChoices(
                [...Object.keys(state.checkChoice), ...Object.keys(state.checkComment)].filter(k => k.startsWith(old)),
              );
              state.checkFormsOpen = false;
              state.checkPart = "photo";
              render();
            },
          },
          f.name,
        ),
      ),
    ),
  );
}

/** «⋯»: то, что нужно изредка. */
function checkMenu(L, parts, x, rows) {
  const withFiles = rows.filter(r => r.work && r.work.files.length);
  const files = withFiles.reduce((n, r) => n + r.work.files.length, 0);
  const title = `${classLabel(L.group)}_ДЗ_${x.day.slice(8)}.${x.day.slice(5, 7)}.zip`;
  const digital = x.id === "digital" ? x : null; // в столбце присланных работ настройки теста ни при чём
  const setMode = value => {
    saveDigitalSettings({ modes: { ...digitalSettings().modes, [digital.key]: value } });
    forgetChoices(Object.keys(state.checkChoice).filter(k => k.startsWith(digital.key + "|") && !/\|photo\|/.test(k)));
    render();
  };
  const actions = {
    only: () => {
      state.checkOnly = state.checkOnly === x.key ? null : x.key;
      state.checkPupil = null;
      render();
    },
    files: () =>
      downloadWorks(
        withFiles.map(r => ({ ...r.work, pupil: r.pupil.name })),
        core.safeFileName(title),
        w => w.pupil,
      ),
    marks: () => setMode("marks"),
    seen: () => setMode("seen"),
    rules: () => openSettings("digital"),
  };
  const absent = absentRows(x, rows);
  const options = [
    absent && ["only", state.checkOnly === x.key ? "Показать всех" : `Только не сдавшие: ${absent.length}`],
    files > 0 && ["files", `Скачать все работы: ${files}`],
    digital && ["marks", "За тест: по процентам"],
    digital && ["seen", "За тест: См и НВ"],
    digital && ["rules", "Настроить проценты"],
  ].filter(Boolean);
  if (!options.length) {
    return null;
  }
  const label = "Ещё";
  return el(
    "button",
    {
      className: "dd more",
      "aria-label": label,
      title: options.map(([, text]) => text).join(", "),
      "aria-haspopup": "listbox",
      "aria-expanded": "false",
      disabled: state.busy || !!state.worksLoading,
      onclick: e =>
        openedDropdown && openedDropdown.label === label
          ? closeDropdown(true)
          : openDropdown(
              e.currentTarget,
              options,
              digital ? digitalRules(digital).mode : "",
              value => actions[value](),
              label,
            ),
    },
    "⋯",
  );
}

/** «Уйдёт: 4 в ДЗ и См в ЦДЗ» — до отправки видно, что появится в журнале. */
function sendingText(x, send) {
  const seen = send.filter(r => r.seen).length;
  return seen
    ? `Уйдёт: ${send.length} в ${x.title} и См в ЦДЗ${seen === send.length ? "" : `: ${seen}`}. См значит «просмотрено».`
    : "";
}

/** Проверять нечего: говорим почему. */
function nothingToCheck(L) {
  const day = dayShort(dayOfLesson(L));
  if (L.sub) {
    return el("div", { className: "s" }, "Это замена: работы и ЦДЗ проверяет учитель этого класса.");
  }
  if (isWorksDayRead(dayOfLesson(L)) && formsOfLesson(L).length) {
    return el(
      "div",
      { className: "s" },
      `К уроку ${day} ЦДЗ не задано, работ никто не прислал, и отметок за ДЗ нет. Пришлют — появятся здесь.`,
    );
  }
  return readingNote("Смотрю, что прислали…", "Не прочитала, что прислали") || el("div", { className: "s" }, "Смотрю…");
}

/** Читаю или не прочиталось, с кнопкой повторить. null — всё прочитано. */
function readingNote(reading, failed) {
  const err = worksNotes.err || digitalNotes.err;
  if (!worksBook || worksBook.p) {
    return el("div", { className: "s" }, reading);
  }
  return err
    ? el(
        "div",
        { className: "row" },
        el("span", { className: "s" }, `${failed}: ${err}.`),
        el("button", { onclick: () => loadWorks() }, "Прочитать ещё раз"),
      )
    : null;
}

/** Отметки за ЦДЗ стоят, а баллов нет: объясняем. */
const bareNote = L =>
  readingNote("Смотрю баллы за тест…", "Баллы за тест не прочитались") ||
  el(
    "div",
    { className: "s" },
    isDigitalGiven(L)
      ? "ЦДЗ вижу, но баллов за него МЭШ не отдал. Отметки — из журнала."
      : "Этого ЦДЗ нет среди заданий, которые отдал МЭШ, поэтому и баллов нет. Отметки — из журнала.",
  );

/** Отправить отметки столбца, но только тех, кто на экране. */
const sendShown = (x, shown) => {
  const rows = rowsToSend(x).filter(r => shown.some(s => s.pupil.id === r.pupil.id));
  return x.id === "registry" ? sendRegistry(x, rows) : placeDigital(x, rows);
};

/** Работы закончились: что выбрано и «Поставить» здесь же, искать кнопку в списке не нужно. */
function checkDoneCard(x, send) {
  const leave = () => {
    state.checkDone = null;
    render();
  };
  return el(
    "div",
    { className: "set" },
    el("b", { className: "h2" }, "Работы закончились"),
    el(
      "div",
      {},
      send.map(r =>
        el(
          "div",
          { className: "ln done" },
          el("span", {}, r.pupil.name),
          x.id === "registry" && el("small", {}, r.inked.length ? `пометки на ${r.inked.length} фото` : "без пометок"),
          el("b", {}, r.target || (r.stands ? r.stands.v : "—")),
        ),
      ),
    ),
    x.id === "registry" && registryDoneNote(x),
    sendingText(x, send) && el("div", { className: "s" }, sendingText(x, send)),
    el(
      "div",
      { className: "row pair" },
      el(
        "button",
        {
          className: "go donego",
          title: "Клавиша Enter",
          disabled: state.busy || state.loading,
          onclick: () => {
            state.checkDone = null;
            sendShown(x, send);
          },
        },
        `Поставить: ${send.length}`,
      ),
      el("button", { onclick: leave }, "К списку"),
    ),
  );
}

/** «Проверить работы подряд: 3». Одна на все столбцы: и ДЗ, и фото с урока. sent — строки с работами. */
function worksInRowButton(x, sent) {
  const unseen = sent.filter(r => r.isUnseen);
  return el(
    "button",
    {
      className: "allw" + (unseen.length ? "" : " pale"),
      onclick: () => openViewer(x, (unseen[0] || sent[0]).pupil.id),
    },
    icon("photo"),
    unseen.length ? `Проверить работы подряд: ${unseen.length}` : `Работы подряд: ${sent.length}`,
  );
}

/** Экран целиком. */
function checkScreen(L, parts) {
  const x = parts.find(p => p.id === state.checkPart) || parts[0];
  const viewing = viewerNow();
  if (viewing) {
    return viewerPanel(viewing);
  }
  const rows = checkRows(x);
  const chosen = state.checkDone === x.key && !state.busy ? rows.filter(r => r.isNew) : [];
  if (chosen.length) {
    return checkDoneCard(x, chosen);
  }
  const absent = state.checkOnly === x.key ? absentRows(x, rows) : null;
  const shown = absent || rows;
  const send = shown.filter(r => r.isNew); // уходит только то, что на экране
  const works = worksPart(parts);
  const sent = checkRows(works).filter(r => r.work);
  const late = rows.filter(r => r.late && !r.isChosen);
  const at = x.id === "digital" && !x.isBare ? digitalAutoAt(x) : null;
  const isAhead = x.day > today();
  const name = nameFormatter(
    rows.map(r => r.pupil.name),
    3,
  );
  const notes = [
    state.worksLoading,
    isAhead && "Урока ещё не было, отметки поставишь потом.",
    sendingText(x, send),
    at && `Поставлю автоматически ${dayShort(at.slice(0, 10))} в ${at.slice(11)}.`,
  ].filter(Boolean);
  return el(
    "div",
    { className: "set" },
    el(
      "div",
      { className: "row", style: "flex-wrap:nowrap" },
      checkColumns(L, parts, x),
      el(
        "button",
        {
          className: send.length && !isAhead ? "go" : "",
          disabled: state.busy || state.loading || !x.form || !send.length || isAhead,
          title: send.length ? "" : rows.some(r => !r.stands) ? "Отметки не выбраны" : "Всё поставлено",
          onclick: () => sendShown(x, shown),
        },
        state.busy && state.progressText ? "Ставлю…" : send.length ? `Поставить: ${send.length}` : "Поставить",
      ),
      checkMenu(L, parts, x, rows),
    ),
    state.checkFormsOpen && checkFormPicker(L, parts),
    x.id === "digital" &&
      !x.form &&
      el("div", { className: "msg warn" }, "У этого предмета в МЭШ нет столбца «Цифровое домашнее задание»."),
    late.length > 0 &&
      el(
        "button",
        {
          disabled: state.busy,
          title: "Досдали после НВ. Подготовлю отметки, уйдут они по кнопке «Поставить»",
          onclick: () => {
            late.forEach(r => chooseMark(x, r, r.should));
            render();
          },
        },
        `Заменить НВ: ${late.length}`,
      ),
    x.isBare && bareNote(L),
    absent &&
      el(
        "div",
        { className: "row lh" },
        el("b", { style: "flex:1" }, `Не сдали: ${absent.length} из ${rows.length}`),
        el(
          "button",
          {
            className: "link",
            onclick: () => {
              state.checkOnly = null;
              render();
            },
          },
          "Показать всех",
        ),
      ),
    notes.map(text => el("div", { className: "s" }, text)),
    el(
      "div",
      {},
      shown.map(r => checkRow(x, r, rows.indexOf(r), name(r.pupil.name), parts)),
    ),
    sent.length > 0 && worksInRowButton(works, sent),
  );
}

// ===== src/page/homework/photo-viewer.js =====
/**
 * Проверка подряд: фото крупно слева, на месте страницы МЭШ, а отметки в панели. Поставила — следующая работа.
 * Страница под фото не меняется. Панель не сбоку или экран узкий — фото показываем в самой панели.
 *
 * state.viewer: { key — часть проверки, sid — ученик, file — номер файла, turn — поворот, full — в натуральную величину }.
 */

/** Открытая работа: { x, row, list, at, file } или null, если смотреть больше нечего. */
function viewerNow() {
  const v = state.viewer;
  const L = v && state.tab === "les" && !state.plan && !state.helpTopic && lessonById(state.selectedLessonId);
  const isRegistry = !!L && v.key === registryKey(L);
  const parts = isRegistry
    ? [registryPart(L)].filter(Boolean)
    : L && isCheckOpen(L) && !isHomeworkOpen(L) && checkParts(L);
  const x = parts && parts.find(p => p.key === v.key);
  if (!x) {
    return null;
  }
  const list = checkRows(x).filter(r => r.work);
  const at = list.findIndex(r => r.pupil.id === v.sid);
  return at < 0 ? null : { x, list, at, row: list[at], file: list[at].work.files[v.file] || null };
}

/** Показать работу ученика. Без номера файла — первое фото. */
function openViewer(x, sid, file) {
  const row = checkRows(x).find(r => r.pupil.id === sid);
  if (!row || !row.work) {
    return;
  }
  const first = row.work.files.findIndex(isImage);
  const n = file === undefined ? Math.max(0, first) : file;
  const shown = row.work.files[n];
  state.viewer = { key: x.key, sid, file: n, turn: (shown && photoTurns.get(shown.id)) || 0, full: false };
  state.checkDone = null;
  lastTouchAt = Date.now();
  x.id === "registry" || markWorksSeen([row.work]);
  render();
}

const photoTurns = new Map(); // id фото из реестра → как его повернули: так оно и уйдёт с пометками

function closeViewer() {
  state.viewer = null;
  render();
}

/** На сколько работ вперёд или назад. */
function stepViewer(dir) {
  const v = viewerNow();
  const next = v && v.list[v.at + dir];
  next && openViewer(v.x, next.pupil.id);
}

/** Стрелки на клавиатуре: сначала все файлы ученика, потом следующий ученик. Назад — так же, с последнего файла. */
function stepPhoto(dir) {
  const v = viewerNow();
  const n = v ? state.viewer.file + dir : -1;
  if (v && v.row.work.files[n]) {
    return openViewer(v.x, v.row.pupil.id, n);
  }
  const next = v && v.list[v.at + dir];
  next && openViewer(v.x, next.pupil.id, dir < 0 ? Math.max(0, next.work.files.length - 1) : undefined);
}

/** Какая работа откроется после отметки: следующая, а в конце — первая из пропущенных. */
const nextWork = ({ list, at, row }) => list[at + 1] || list.find(r => r.isUnseen && r !== row) || null;

/** Выбрали отметку: следующая работа, а после последней — «Поставить» здесь же. */
function markInViewer(value) {
  const v = viewerNow();
  if (!v || v.x.day > today() || !v.x.form || v.row.locked) {
    return;
  }
  const next = nextWork(v);
  chooseMark(v.x, v.row, value);
  if (next) {
    return openViewer(v.x, next.pupil.id);
  }
  state.checkPart = v.x.id; // в список — на тот столбец, куда ставили
  state.checkDone = v.x.key;
  checkDoneAt = Date.now();
  closeViewer();
}

// все отметки, как в списке. «Вместо 2 ставить НВ» в настройках — только про автоматические за тест
const VIEWER_MARKS = ["5", "4", "3", "2", "НВ", "См"];

/** Клавиши отметок. НВ и См — и на цифровом блоке, под правую руку, и буквами Н и С в любой раскладке. */
const MARK_KEYS = { 5: "5", 4: "4", 3: "3", 2: "2", 0: "НВ", ".": "См", ",": "См" };
const MARK_LETTERS = { KeyY: "НВ", KeyC: "См" };
const KEY_HINTS = { НВ: "Клавиша 0 или Н", См: "Клавиша «точка» или С" };

const isBigPhoto = () => dockedWidth > 0;

/** Повёрнутое боком фото меряем наоборот: его ширина упирается в высоту места, и наоборот. */
const sideSize = () =>
  isBigPhoto() ? `max-width:${realHeight() - 90}px;max-height:${realWidth() - dockedWidth - 28}px` : "";

/** Картинка или почему её нет. */
function photoNode(file) {
  if (!file) {
    return el("div", {}, "Файлов нет, только ответ.");
  }
  if (!isImage(file)) {
    return el("div", {}, `«${file.name || "файл"}» здесь не показать. Скачай его.`);
  }
  const x = shownFile(file);
  if (x.p) {
    return el("div", {}, "Открываю фото…");
  }
  if (x.err || x.broken) {
    return el(
      "div",
      {},
      el("div", {}, x.broken ? "Браузер не показывает это фото. Скачай его." : `Фото не открылось. ${FILE_HELP}`),
      x.err &&
        el(
          "button",
          {
            style: "margin-top:8px",
            onclick: () => {
              fileUrls.delete(file.id);
              render();
            },
          },
          "Открыть ещё раз",
        ),
    );
  }
  const { turn, full } = state.viewer;
  if (file.uuid) {
    return inkSheet(file, x.url, state.viewer, () => {
      x.broken = true;
      render();
    });
  }
  return el("img", {
    className: "photo" + (full ? " full" : "") + (turn % 180 ? " side" : ""),
    src: x.url,
    alt: "Работа ученика",
    style: turn ? `rotate:${turn}deg;${turn % 180 && !full ? sideSize() : ""}` : "",
    onclick: () => {
      state.viewer.full = !full;
      render();
    },
    onerror: () => {
      x.broken = true;
      render();
    },
  });
}

/** Кнопки под фото: листать файлы ученика, повернуть, скачать. */
function photoTools({ row, file }) {
  const { files } = row.work;
  const n = files.indexOf(file);
  const show = k => openViewer(viewerNow().x, row.pupil.id, k);
  return el(
    "div",
    { className: "row ptools" },
    files.length > 1 &&
      el("button", { disabled: n < 1, "aria-label": "Прежний файл", onclick: () => show(n - 1) }, "‹"),
    files.length > 1 && el("span", {}, `${isImage(file) ? "Фото" : "Файл"} ${n + 1} из ${files.length}`),
    files.length > 1 &&
      el(
        "button",
        { disabled: n >= files.length - 1, "aria-label": "Следующий файл", onclick: () => show(n + 1) },
        "›",
      ),
    file &&
      isImage(file) &&
      el(
        "button",
        {
          onclick: () => {
            state.viewer.turn = (state.viewer.turn + 90) % 360;
            file.uuid && photoTurns.set(file.id, state.viewer.turn);
            render();
          },
        },
        "Повернуть",
      ),
    file &&
      file.uuid &&
      isImage(file) &&
      el(
        "button",
        {
          onclick: () => {
            state.viewer.full = !state.viewer.full;
            render();
          },
        },
        state.viewer.full ? "Уместить" : "Крупнее",
      ),
    file &&
      el(
        "button",
        {
          disabled: !!state.worksLoading,
          onclick: () => downloadWorks([{ ...row.work, files: [file] }], "", () => row.pupil.name),
        },
        "Скачать",
      ),
    el("button", { onclick: closeViewer }, "Закрыть"),
  );
}

let photoShown = ""; // что сейчас нарисовано: из-за каждой перерисовки панели фото не мигает

/** Крупное фото слева от панели. */
function renderPhoto() {
  const v = panelVisible && isBigPhoto() ? viewerNow() : null;
  if (!v) {
    photoShown = "";
    ui.photo && ui.photo.remove();
    ui.photo = null;
    return;
  }
  if (!ui.photo) {
    ui.photo = el("div", { className: "big", role: "region", "aria-label": "Работа ученика" });
    ui.root.append(ui.photo);
    photoShown = "";
  }
  Object.assign(ui.photo.style, {
    zoom: String(1 / zoomFactor),
    width: realWidth() - dockedWidth + "px",
    height: realHeight() + "px",
  });
  const known = v.file && fileUrls.get(v.file.id);
  const now = JSON.stringify([state.viewer, known, state.worksLoading]);
  if (now !== photoShown) {
    photoShown = now;
    const node = photoNode(v.file);
    const drawn = inkFileNow();
    ui.photo.replaceChildren(
      ...[drawn && inkTools(drawn), el("div", { className: "bigin" }, node), photoTools(v)].filter(Boolean),
    );
    const following = v.row.work.files[state.viewer.file + 1];
    if (known && known.url && following && isImage(following)) {
      shownFile(following); // следующее фото грузим заранее
    }
    const loaded = v.file && fileUrls.get(v.file.id);
    photoShown = JSON.stringify([state.viewer, loaded, state.worksLoading]);
  }
}

/** Панель во время проверки: чья работа, баллы, ответ и отметки. */
function viewerPanel(v) {
  const { x, row, list, at } = v;
  const { stands, target, isNew } = row;
  const isRegistry = x.id === "registry";
  const info = isRegistry ? null : worksAt(x.gid, x.day);
  const drawn = isBigPhoto() ? null : inkFileNow();
  const mark = value =>
    el(
      "button",
      {
        className: isNew && target === value ? "kept" : stands && stands.v === value ? "sel" : "",
        "aria-pressed": String((isNew && target ? target : (stands || {}).v) === value),
        "aria-label": `${row.pupil.name}: ${value}`,
        title: KEY_HINTS[value] || `Клавиша ${value}`,
        disabled: state.busy || !x.form || x.day > today() || !!row.locked,
        onclick: () => markInViewer(value),
      },
      value,
    );
  const next = nextWork(v);
  return el(
    "div",
    { className: "set view" },
    el(
      "div",
      { className: "row", style: "flex-wrap:nowrap" },
      el(
        "button",
        { disabled: at < 1, "aria-label": "Прежний ученик", title: "Прежний ученик", onclick: () => stepViewer(-1) },
        "‹",
      ),
      el("b", { className: "one", style: "flex:1;text-align:center" }, row.pupil.name),
      el(
        "button",
        {
          disabled: !list[at + 1],
          "aria-label": "Следующий ученик",
          title: "Следующий ученик",
          onclick: () => stepViewer(1),
        },
        "›",
      ),
    ),
    el(
      "div",
      { className: "s", style: "text-align:center" },
      [`Ученик ${at + 1} из ${list.length}`, resultText(row), workSummary(row.work)].filter(Boolean).join(" · "),
    ),
    info && info.text && el("div", { className: "s asked", title: info.text }, "Задано: " + info.text),
    row.work.answer && el("div", { className: "said" }, row.work.answer),
    drawn && inkTools(drawn),
    !isBigPhoto() && [photoNode(v.file), photoTools(v)],
    !isRegistry && replyField(row.work),
    checkCommentField(x, row),
    el("div", { className: "vmarks" }, VIEWER_MARKS.map(mark)),
    el(
      "div",
      { className: "s" },
      row.locked
        ? "МЭШ закрыл этот урок: работу можно только смотреть."
        : x.day > today()
          ? "Урока ещё не было, отметки поставишь потом."
          : `${isRegistry ? `Отметка за «${x.form.name}»` : `Отметка в ${x.title}`}${row.seen ? " и См в ЦДЗ" : ""}. ${next ? "После неё откроется следующая работа" : "Это последняя работа"}. В МЭШ всё уйдёт одной кнопкой в конце.`,
    ),
    isRegistry &&
      !row.locked &&
      row.work.files.length < PHOTOS_PER_PUPIL &&
      el("button", { disabled: state.busy, onclick: () => pickPhotos(x, row) }, "Добавить фото"),
    el("button", { onclick: closeViewer }, "К списку"),
  );
}

// С клавиатуры: 5 4 3 2 0 и точка — отметка, стрелки — фото, потом следующий ученик, Esc — закрыть. Пока открыто фото, странице МЭШ эти клавиши не нужны
addEventListener(
  "keydown",
  e => {
    if (!ui || !state.viewer || e.ctrlKey || e.altKey || e.metaKey || e.repeat || !viewerNow()) {
      return;
    }
    const a = ui.root.activeElement || document.activeElement;
    if (a && /^(TEXTAREA|INPUT|SELECT)$/.test(a.tagName)) {
      return;
    }
    const keys = {
      Escape: closeViewer,
      ArrowLeft: () => stepPhoto(-1),
      ArrowRight: () => stepPhoto(1),
    };
    const mark = MARK_KEYS[e.key] || MARK_LETTERS[e.code];
    const act = keys[e.key] || (mark && !state.busy && (() => markInViewer(mark)));
    if (act) {
      e.preventDefault();
      e.stopImmediatePropagation();
      act();
    }
  },
  true,
);

let checkDoneAt = 0; // когда показали «Работы закончились»

// Enter после последней работы — «Поставить». Только то, что уже видно полсекунды, и только если фокус ни на чём другом
addEventListener(
  "keydown",
  e => {
    const button = e.key === "Enter" && ui && panelVisible && !state.viewer && ui.view.querySelector(".donego");
    if (!button || e.repeat || e.ctrlKey || e.altKey || e.metaKey || Date.now() - checkDoneAt < 500) {
      return;
    }
    const a = document.activeElement;
    if (ui.root.activeElement || (a && a !== document.body && a !== ui.host)) {
      return;
    }
    e.preventDefault();
    e.stopImmediatePropagation();
    button.click();
  },
  true,
);

// ===== src/page/photo-works/registry-api.js =====
/**
 * «Реестр фото работ» МЭШ: чьи работы с фото есть к уроку, сами фото, добавить, заменить, поставить отметку.
 *
 * Адреса раздела и заголовки не угадываем, а узнаём у самой страницы МЭШ, когда учитель один раз откроет реестр:
 * settings.registry = { base, headers, store, storeHeaders, markKeys }. Ключей входа здесь нет, только способ их взять.
 * Вид запросов — из открытого кода страницы реестра (29.12.2026). На настоящем МЭШ запись ещё не проверена.
 */

const REGISTRY_PAGE = "/teacher/study-process/works-registry";
const PHOTO_WORK_TYPE = "INDEPENDENT_WORK"; // «Самостоятельная работа»: с этим типом страница заводит любую работу
const PHOTO_STORE = "ezd-attachments";
const PHOTO_MAX = 20 * 1024 * 1024;
const PHOTOS_PER_PUPIL = 10;
const REGISTRY_FRESH_MS = 600000;

const REGISTRY_PATH = /\/(student_work(\/|$)|(files|mark)\/by_student_work\/)/;

const registryNotes = { tries: [] }; // для отчёта, без имён
const registryBook = {}; // урок → { at, p, err, rows: { ученик → строка } }
const storeHeaders = {}; // только в памяти

const registryAccess = () => settings.get().registry || {};
const isRegistryKnown = () => !!registryAccess().base;

const pathOf = url => new URL(url, location.href).pathname;
const isRegistryUrl = url => REGISTRY_PATH.test(pathOf(url));
/** Хранилище файлов: ключ у него свой, на каждый файл новый. За вход в МЭШ его принимать нельзя. */
const isPhotoStoreUrl = url => pathOf(url).includes(`/${PHOTO_STORE}/`);

function saveRegistryAccess(change) {
  const o = settings.get();
  const next = { ...o.registry, ...change };
  if (settingsKey() && JSON.stringify(next) !== JSON.stringify(o.registry)) {
    o.registry = next;
    settings.set(o);
    return true;
  }
  return false;
}

/** Страница МЭШ обратилась к реестру с этим заголовком. */
function noteRegistryHeader(k, v, url) {
  if (!v || /^(accept|content-type)$/.test(k)) {
    return;
  }
  const u = new URL(url, location.href);
  const base = u.origin + u.pathname.slice(0, u.pathname.search(REGISTRY_PATH));
  const isNew = saveRegistryAccess({
    base,
    headers: { ...registryAccess().headers, [k]: describeHeader(k, String(v)) },
  });
  isNew && setTimeout(render, 500);
}

/** Страница МЭШ обратилась к хранилищу фото. */
function notePhotoStore(url, k, v) {
  const u = new URL(url, location.href);
  const store = u.origin + u.pathname.slice(0, u.pathname.indexOf(`/${PHOTO_STORE}/`));
  if (!/(^|\.)mos\.ru$/.test(u.hostname)) {
    return;
  }
  const change = { store };
  if (k && v && !/^(accept|content-type)$/.test(k)) {
    storeHeaders[k] = String(v);
    change.storeHeaders = { ...registryAccess().storeHeaders, [k]: describeHeader(k, String(v)) };
  }
  saveRegistryAccess(change);
}

/** Как МЭШ сам отправляет отметку из реестра: запоминаем названия полей, без значений. */
function learnRegistryMark(url, body) {
  try {
    const [mark] = JSON.parse(body).marks;
    /\/mark\/by_student_work\//.test(url) && saveRegistryAccess({ markKeys: Object.keys(mark) });
  } catch {}
}

/** Заголовки по запомненному способу. */
function headersBy(recipe, memory) {
  const out = {};
  for (const [k, x] of Object.entries(recipe || {})) {
    const v = x === "?" ? memory[k] : x.v || (x.of === "token" ? bareToken() : authHeaders[x.of]);
    v && (out[k] = v);
  }
  return out;
}

async function registryApi(method, path, body) {
  const { base, headers } = registryAccess();
  const only = { ...authHeaders, "x-mes-subsystem": "teacherweb", ...headersBy(headers, {}) };
  try {
    return await api(method, base + path, { body, only });
  } catch (e) {
    registryNotes.tries.push({ method, path: path.replace(/\d{3,}/g, "…"), status: e.status });
    registryNotes.tries.splice(0, registryNotes.tries.length - 8);
    throw e.status === 401 ? new MeshError("реестр фото работ меня не пустил, открой его в МЭШ ещё раз", 403) : e;
  }
}

const extensionOf = name => (/\.([a-z0-9]+)$/i.exec(name || "") || [])[1] || "";

const registryFile = f => ({
  id: f.file_uuid,
  uuid: f.file_uuid,
  original: f.original_file_uuid || f.file_uuid,
  name: f.file_name || "фото.jpg",
  type: /^\.?(png|jpe?g)$/i.test(f.extension || extensionOf(f.file_name)) ? "image/" : "",
  size: f.size,
  order: f.order_number || 1,
  link: f.link || f.file_link || f.url || null,
  byPupil: f.uploaded_by === "student",
});

const readWorkFiles = async workId =>
  asList(((await registryApi("GET", `/files/by_student_work/${workId}`)) || {}).files)
    .map(registryFile)
    .sort((a, b) => a.order - b.order);

/** Прочитать реестр урока. */
async function loadRegistry(L) {
  const known = registryBook[L.id];
  if (known && known.p) {
    return known.p;
  }
  const x = (registryBook[L.id] = { rows: {}, ...known, at: Date.now(), err: null });
  x.p = (async () => {
    try {
      const d = await registryApi("POST", "/student_work/registry", {
        lesson_schedule_item_id: L.id,
        work_type: PHOTO_WORK_TYPE,
        page: 1,
        per_page: 100,
        sort_by: "name",
        sort_direction: "asc",
      });
      const rows = {};
      const list = ((d || {}).registry || []).filter(r => r.student_profile_id);
      for (let k = 0; k < list.length; k += 4) {
        await Promise.all(
          list.slice(k, k + 4).map(async r => {
            const w = r.student_work || {};
            rows[r.student_profile_id] = {
              locked: !!r.change_not_allowed,
              workId: w.student_work_id || null,
              marks: (w.marks || []).map(m => m.mark_id).filter(Boolean),
              files: w.files_attached ? await readWorkFiles(w.student_work_id) : [],
            };
          }),
        );
      }
      Object.assign(x, { rows, read: true });
    } catch (e) {
      x.err = e.message;
    }
    x.p = null;
    x.at = Date.now();
    restoreRegistryDrafts(L);
    render();
  })();
  return x.p;
}

/** Реестр открытого урока; читает сам, когда пора. */
function registryOf(L) {
  if (!isRegistryKnown() || !isLoggedIn() || L.given || L.sub || dayOfLesson(L) > today()) {
    return null;
  }
  const x = registryBook[L.id];
  if (!state.busy && !state.loading && (!x || (!x.p && !x.err && Date.now() - x.at > REGISTRY_FRESH_MS))) {
    loadRegistry(L);
  }
  return registryBook[L.id] || null;
}

const photoPath = uuid => `${academicYearId()}/student_works/${PHOTO_WORK_TYPE}/${uuid}`;

/** Само фото. Способов войти в хранилище несколько, чтение ничего не меняет. */
async function fetchRegistryPhoto(file) {
  document.querySelectorAll(`img[src*="/${PHOTO_STORE}/"]`).forEach(e => notePhotoStore(e.src));
  const { store, storeHeaders: recipe } = registryAccess();
  if (!store && !file.link) {
    throw new Error("Не знаю, где МЭШ хранит фото");
  }
  const url = new URL(file.link || `${store}/${PHOTO_STORE}/${photoPath(file.uuid)}`, location.origin);
  const own = /(^|\.)mos\.ru$/.test(url.hostname);
  for (const headers of own ? [headersBy(recipe, storeHeaders), { ...authHeaders }, {}] : [{}]) {
    const r = await nativeFetch(url, { headers, credentials: own ? "include" : "omit" }).catch(() => null);
    const type = r ? r.headers.get("content-type") || "" : "";
    const blob = r && r.ok && !/text\/html|json/i.test(type) ? await r.blob() : null;
    fileTries.push({ place: "реестр", status: r ? r.status : 0, type, isIt: !!blob });
    fileTries.splice(0, fileTries.length - 12);
    if (blob && blob.size) {
      return blob;
    }
  }
  throw new Error("Фото не открылось");
}

/** Положить файл в хранилище МЭШ. В работе он появится только после bind — отдельного запроса. */
async function storePhoto(workId, blob, name) {
  const { store } = registryAccess();
  if (!store) {
    throw new MeshError("не знаю, куда МЭШ кладёт фото. Открой в реестре любую работу с фото, я запомню", 400);
  }
  const place = await registryApi("POST", `/files/by_student_work/${workId}/storage_access`);
  if (!place || !place.token || !place.file_uuid) {
    throw new MeshError("МЭШ не дал места для фото", 400);
  }
  const form = new FormData();
  form.append("content", blob, name);
  const path = place.file_uri_part || photoPath(place.file_uuid);
  const r = await nativeFetch(`${store}/${place.file_storage_name || PHOTO_STORE}/${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${place.token}` },
    body: form,
  }).catch(() => null);
  if (!r || !r.ok) {
    registryNotes.tries.push({ method: "POST", path: "хранилище", status: r ? r.status : 0 });
    throw new MeshError(r ? `хранилище МЭШ не приняло фото (${r.status})` : "нет связи с МЭШ", r ? r.status : 0);
  }
  return { file_uuid: place.file_uuid, file_name: name, size: blob.size, extension: extensionOf(name).toLowerCase() };
}

/** Новая работа ученика на этом уроке: её номер. */
async function createPhotoWork(L, pupil) {
  const d = await registryApi("POST", "/student_work", {
    lesson_schedule_item_id: L.id,
    student_profile_id: pupil.id,
    work_type: PHOTO_WORK_TYPE,
  });
  if (!d || !d.id) {
    throw new MeshError("МЭШ не завёл работу", 400);
  }
  return d.id;
}

/** Отметка за работу из реестра. Поля те же, что у обычной; если видели, какие шлёт сам МЭШ, — ровно они. */
function postWorkMark(workId, body) {
  const { markKeys } = registryAccess();
  const mark = markKeys ? Object.fromEntries(Object.entries(body).filter(([k]) => markKeys.includes(k))) : body;
  return registryApi("POST", `/mark/by_student_work/${workId}`, { marks: [mark] });
}

// ===== src/page/photo-works/registry-rows.js =====
/**
 * Работы с фото в столбце урока: у кого фото есть, у кого ждут проверки, что уйдёт в МЭШ.
 *
 * Столбец похож на столбцы «Проверить» (homework/check-rows.js), только id у него "registry". Поэтому фото крупно,
 * отметки и клавиши — те же, из homework/photo-viewer.js. Строгий столбец — вид работы, где фото обязательно:
 * без фото отметку там не ставим.
 */

const registryKey = L => L.id + "|registry";

/** Столбец с фото для выбранного вида работы или null: реестра не знаем, он не прочитан, или фото здесь ни при чём. */
function registryPart(L) {
  const setup = state.lessonSetup && state.lessonSetup.lid === L.id ? state.lessonSetup : null;
  const form = setup && setup.forms.find(f => f.id === setup.form);
  const book = form && !core.isControl(form.name) ? registryOf(L) : null;
  if (!book || !book.read) {
    return null;
  }
  return {
    id: "registry",
    key: registryKey(L),
    gid: L.groupId,
    day: dayOfLesson(L),
    lesson: L,
    form,
    title: shortFormName(form, setup.forms),
    isStrict: core.needsPhoto(form.name),
    book,
    stands: standsInForm(L, form),
  };
}

function registryRows(x) {
  const own = new Set(
    Object.values(state.marks[x.lesson.id] || {})
      .flat()
      .filter(m => m.form !== x.form.id)
      .map(m => String(m.id)),
  );
  return studentsOfLesson(x.lesson.id).map(pupil => {
    const r = x.book.rows[pupil.id] || { files: [], marks: [], workId: null, locked: false };
    const key = rowKey(x, pupil);
    const stands = x.stands[pupil.id] || null;
    const isElsewhere = !stands && r.marks.some(id => own.has(String(id))); // за эту работу отметка в другом столбце
    const chosen = state.checkChoice[key];
    const said = stands ? String((stands.raw || {}).comment || "").trim() : "";
    const typed = state.checkComment[key];
    const comment = typed === undefined ? said : typed.trim();
    const target = chosen || (stands && comment !== said ? stands.v : null);
    const inked = r.files.filter(f => inkOf(f).length);
    const isDone = !!stands || isElsewhere;
    return {
      pupil,
      result: null,
      tries: [],
      work: r.files.length ? { key: "reg", sid: pupil.id, name: pupil.name, files: r.files, answer: "" } : null,
      workId: r.workId,
      locked: r.locked,
      stands,
      isDone,
      target,
      isChosen: chosen !== undefined,
      isUnseen: r.files.length > 0 && !r.locked && !isDone && !chosen,
      comment,
      inked,
      isNew: !r.locked && (!!target || inked.length > 0),
      seen: false,
    };
  });
}

// ——— Черновик: пометки и выбранные отметки переживают закрытие вкладки. Имён здесь нет ———

const DRAFT_DAYS = 30;

const registryDrafts = () => settings.get().photoDrafts || {};

function saveRegistryDraft(key, change) {
  const o = settings.get();
  const fresh = Object.entries(o.photoDrafts || {}).filter(([, d]) => d.at >= shiftDay(today(), -DRAFT_DAYS));
  o.photoDrafts = { ...Object.fromEntries(fresh) };
  const next = { ...o.photoDrafts[key], ...change, at: today() };
  const isEmpty = !(next.ink || []).length && !next.mark && !next.comment;
  isEmpty ? delete o.photoDrafts[key] : (o.photoDrafts[key] = next);
  settings.set(o);
}

/** Выбранное в прошлый раз возвращаем в память вкладки. */
function restoreRegistryDrafts(L) {
  for (const [key, d] of Object.entries(registryDrafts())) {
    if (key.startsWith(registryKey(L) + "|")) {
      d.mark && !(key in state.checkChoice) && (state.checkChoice = { ...state.checkChoice, [key]: d.mark });
      d.comment && !(key in state.checkComment) && (state.checkComment = { ...state.checkComment, [key]: d.comment });
    }
  }
}

/** Запомнить выбранную отметку и комментарий этого ученика. */
const keepRegistryChoice = key =>
  saveRegistryDraft(key, { mark: state.checkChoice[key] || null, comment: state.checkComment[key] || null });

// ===== src/page/photo-works/ink.js =====
/**
 * Пометки учителя на фото. Хранятся фигурами, а не картинкой, поэтому их можно стереть и отменить, а оригинал цел,
 * пока не нажали «Поставить».
 *
 * Координаты — в тысячных долях ширины фото. Фигуры:
 *   { t: "pen", c — цвет, p: [x, y, x, y…] }, { t: "sign" | "text", v — что написано, x, y, c, r — наклон }.
 * r нужен, когда фото повёрнуто: учитель видит надпись прямо, а лежит она вдоль повёрнутого листа.
 */

const INK = { red: "#dc2626", green: "#15803d", black: "#111111" };
const PEN_WIDTH = 5;
const SIGN_SIZE = 74;
const TEXT_SIZE = 42;
const INK_FONT = "Arial, sans-serif";

const inkHistory = new Map(); // id фото → прежние наборы фигур, для «Отменить»

const inkKey = file => "ink|" + file.uuid;
const inkOf = file => (file.uuid && (registryDrafts()[inkKey(file)] || {}).ink) || [];

function setInk(file, shapes, isUndo) {
  if (!isUndo) {
    inkHistory.set(file.id, [...(inkHistory.get(file.id) || []).slice(-60), inkOf(file)]);
  }
  saveRegistryDraft(inkKey(file), { ink: shapes });
  lastTouchAt = Date.now();
  repaintInk();
  render();
}

function undoInk(file) {
  const before = inkHistory.get(file.id) || [];
  before.length && setInk(file, before.pop(), true);
}

const sizeOf = s => (s.t === "sign" ? SIGN_SIZE : TEXT_SIZE);

const penPath = p => {
  let d = `M${p[0]} ${p[1]}`;
  for (let k = 2; k < p.length; k += 2) {
    d += ` L${p[k]} ${p[k + 1]}`;
  }
  return p.length === 2 ? d + ` l0.1 0` : d; // точка: нажали и отпустили
};

const inkNode = s =>
  s.t === "pen"
    ? svgNode("path", {
        d: penPath(s.p),
        fill: "none",
        stroke: s.c,
        "stroke-width": PEN_WIDTH,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
      })
    : svgNode(
        "text",
        {
          x: s.x,
          y: s.y,
          fill: s.c,
          stroke: "#fff",
          "stroke-width": 7,
          "stroke-linejoin": "round",
          "paint-order": "stroke",
          style: `font:700 ${sizeOf(s)}px ${INK_FONT}`, // не атрибутом: иначе размер возьмут стили панели
          "text-anchor": s.t === "sign" ? "middle" : "start",
          "dominant-baseline": "central",
          transform: `rotate(${s.r || 0} ${s.x} ${s.y})`,
        },
        s.v,
      );

/** Ближайшая к точке фигура, если попали рядом. */
function shapeAt(shapes, x, y) {
  let best = -1;
  let near = 45;
  shapes.forEach((s, k) => {
    let d = Infinity;
    if (s.t === "pen") {
      for (let i = 0; i < s.p.length; i += 2) {
        d = Math.min(d, Math.hypot(s.p[i] - x, s.p[i + 1] - y));
      }
    } else {
      const a = ((s.r || 0) * Math.PI) / 180;
      const along = (x - s.x) * Math.cos(a) + (y - s.y) * Math.sin(a);
      const across = Math.abs((y - s.y) * Math.cos(a) - (x - s.x) * Math.sin(a));
      const long = s.t === "text" ? s.v.length * TEXT_SIZE * 0.55 : 0;
      d = Math.hypot(Math.max(0, -along, along - long), across);
    }
    if (d < near) {
      near = d;
      best = k;
    }
  });
  return best;
}

/** Фото вместе с пометками: новый файл JPEG. turn — как его повернул учитель. */
async function photoWithInk(blob, shapes, turn) {
  const img = await createImageBitmap(blob, { imageOrientation: "from-image" });
  const [w, h] = [img.width, img.height];
  const isSide = turn % 180 !== 0;
  const canvas = document.createElement("canvas");
  canvas.width = isSide ? h : w;
  canvas.height = isSide ? w : h;
  const g = canvas.getContext("2d");
  g.fillStyle = "#fff";
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.translate(canvas.width / 2, canvas.height / 2);
  g.rotate((turn * Math.PI) / 180);
  g.translate(-w / 2, -h / 2);
  g.drawImage(img, 0, 0);
  g.scale(w / 1000, w / 1000);
  g.lineCap = g.lineJoin = "round";
  for (const s of shapes) {
    if (s.t === "pen") {
      g.strokeStyle = s.c;
      g.lineWidth = PEN_WIDTH;
      g.stroke(new Path2D(penPath(s.p)));
      continue;
    }
    g.save();
    g.translate(s.x, s.y);
    g.rotate(((s.r || 0) * Math.PI) / 180);
    g.font = `700 ${sizeOf(s)}px ${INK_FONT}`;
    g.textAlign = s.t === "sign" ? "center" : "left";
    g.textBaseline = "middle";
    g.strokeStyle = "#fff";
    g.lineWidth = 7;
    g.strokeText(s.v, 0, 0);
    g.fillStyle = s.c;
    g.fillText(s.v, 0, 0);
    g.restore();
  }
  for (const quality of [0.92, 0.8, 0.6]) {
    const out = await new Promise(done => canvas.toBlob(done, "image/jpeg", quality));
    if (out && out.size <= PHOTO_MAX) {
      return out;
    }
  }
  throw new MeshError("фото с пометками больше 20 МБ", 400);
}

// ===== src/page/photo-works/ink-board.js =====
/**
 * Рисование на фото: лист с пометками и ряд инструментов над ним.
 * Значок не тащат, а выбирают и щёлкают по работе столько раз, сколько нужно.
 */

const SIGNS = [
  ["✓", "Верно", INK.green],
  ["✗", "Неверно", INK.red],
  ["+", "Плюс", INK.green],
  ["±", "Плюс-минус", INK.red],
  ["−", "Минус", INK.red],
];
const INK_PHRASES = ["Молодец!", "Отлично!", "Хорошо", "Переделай", "Допиши", "Проверь вычисления"];
const OWN_PHRASES = 5;

/** Что сейчас в руке: { kind: "sign" | "phrase" | "text" | "pen" | "erase", v }. */
const inkTool = { kind: "sign", v: "✓", color: INK.red };

const ownPhrases = () => settings.get().inkPhrases || [];

function rememberPhrase(text) {
  if (!INK_PHRASES.includes(text)) {
    const o = settings.get();
    o.inkPhrases = [text, ...ownPhrases().filter(x => x !== text)].slice(0, OWN_PHRASES);
    settings.set(o);
  }
}

function takeTool(kind, v) {
  Object.assign(inkTool, { kind, v });
  repaintInk();
}

/** Фото этого экрана, на котором можно рисовать, или null. */
function inkFileNow() {
  const v = viewerNow();
  return v && v.x.id === "registry" && !v.row.locked && v.file && isImage(v.file) ? v.file : null;
}

function inkTools(file) {
  const tool = (label, kind, v, text, extra) =>
    el(
      "button",
      {
        className: inkTool.kind === kind && (v === undefined || inkTool.v === v) ? "sel" : "",
        "aria-pressed": String(inkTool.kind === kind && (v === undefined || inkTool.v === v)),
        "aria-label": label,
        title: label,
        onclick: () => takeTool(kind, v),
        ...extra,
      },
      text,
    );
  const phrases = [...ownPhrases(), ...INK_PHRASES];
  return el(
    "div",
    { className: "inktools", role: "toolbar", "aria-label": "Пометки на фото" },
    SIGNS.map(([v, label]) => tool(label, "sign", v, v)),
    el(
      "select",
      {
        className: inkTool.kind === "phrase" ? "sel" : "",
        "aria-label": "Готовая фраза",
        title: "Готовая фраза: выбери и щёлкни по фото",
        onchange: e => {
          takeTool("phrase", e.target.value);
        },
      },
      el("option", { value: "", disabled: true, selected: inkTool.kind !== "phrase" }, "Фраза"),
      phrases.map(p => el("option", { value: p, selected: inkTool.kind === "phrase" && inkTool.v === p }, p)),
    ),
    tool("Своя надпись", "text", undefined, "Т"),
    tool("Ручка", "pen", undefined, icon("pencil")),
    Object.entries({ Красный: INK.red, Зелёный: INK.green, Чёрный: INK.black }).map(([name, c]) =>
      el("button", {
        className: "inkdot" + (inkTool.color === c ? " sel" : ""),
        style: `--ink:${c}`,
        "aria-label": `${name} цвет`,
        "aria-pressed": String(inkTool.color === c),
        title: `${name}: ручка и надписи`,
        onclick: () => {
          inkTool.color = c;
          takeTool(/^(pen|text|phrase)$/.test(inkTool.kind) ? inkTool.kind : "pen", inkTool.v);
        },
      }),
    ),
    tool("Ластик", "erase", undefined, icon("eraser"), { title: "Ластик: щёлкни по пометке" }),
    el(
      "button",
      {
        "aria-label": "Отменить последнюю пометку",
        title: "Отменить последнюю пометку",
        disabled: !(inkHistory.get(file.id) || []).length,
        onclick: () => undoInk(file),
      },
      icon("undo"),
    ),
  );
}

/** Обновить пометки и кнопки, не трогая само фото: иначе оно мигало бы на каждый щелчок. */
function repaintInk() {
  const v = ui && viewerNow();
  if (!v || !v.file) {
    return;
  }
  ui.root.querySelectorAll("svg.ink").forEach(svg => svg.replaceChildren(...inkOf(v.file).map(inkNode)));
  const file = inkFileNow();
  file && ui.root.querySelectorAll(".inktools").forEach(node => node.replaceWith(inkTools(file)));
}

/** Точка листа под мышкой, с учётом поворота. */
function inkPoint(e, sheet, ratio, turn) {
  const q = sheet.getBoundingClientRect();
  const a = (e.clientX - q.left) / q.width;
  const b = (e.clientY - q.top) / q.height;
  const [x, y] = { 0: [a, b], 90: [b, 1 - a], 180: [1 - a, 1 - b], 270: [1 - b, a] }[turn];
  return [Math.round(x * 1000), Math.round(y * 1000 * ratio)];
}

/** Поле для своей надписи прямо на фото. */
function typeOnPhoto(file, sheet, [x, y], ratio, turn) {
  let isOver = false;
  const finish = isKept => {
    if (isOver) {
      return;
    }
    isOver = true;
    const text = field.value.trim();
    field.remove();
    if (isKept && text) {
      rememberPhrase(text);
      setInk(file, [...inkOf(file), { t: "text", v: text, x, y, c: inkTool.color, r: -turn }]);
    }
  };
  const field = el("input", {
    type: "text",
    className: "inktext",
    maxLength: 80,
    "aria-label": "Надпись на фото",
    placeholder: "Напиши и нажми Enter",
    style: `left:${x / 10}%;top:${y / 10 / ratio}%;rotate:${-turn}deg`,
    onblur: () => finish(true),
    onpointerdown: e => e.stopPropagation(),
    onkeydown: e => {
      e.stopPropagation();
      if (/^(Enter|Escape)$/.test(e.key) && !e.isComposing) {
        finish(e.key === "Enter");
      }
    },
  });
  sheet.append(field);
  setTimeout(() => field.focus(), 0);
}

/** Нажали на фото: поставить значок, писать, стереть или вести линию. */
function onInkDown(e, file, sheet, ratio, turn) {
  if (e.button || state.busy || !inkFileNow()) {
    return;
  }
  e.preventDefault();
  const [x, y] = inkPoint(e, sheet, ratio, turn);
  const shapes = inkOf(file);
  const { kind, v, color } = inkTool;
  if (kind === "erase") {
    const k = shapeAt(shapes, x, y);
    return k >= 0 && setInk(file, shapes.toSpliced(k, 1));
  }
  if (kind === "text") {
    return typeOnPhoto(file, sheet.querySelector(".inksheet"), [x, y], ratio, turn);
  }
  if (kind !== "pen") {
    const isSign = kind === "sign";
    const c = isSign ? SIGNS.find(s => s[0] === v)[2] : color;
    return setInk(file, [...shapes, { t: isSign ? "sign" : "text", v, x, y, c, r: -turn }]);
  }
  const p = [x, y];
  const line = inkNode({ t: "pen", c: color, p });
  sheet.querySelector("svg.ink").append(line);
  const move = m => {
    const [a, b] = inkPoint(m, sheet, ratio, turn);
    if (Math.hypot(a - p.at(-2), b - p.at(-1)) >= 3) {
      p.push(a, b);
      line.setAttribute("d", penPath(p));
    }
  };
  const stop = () => {
    removeEventListener("pointermove", move, true);
    ["pointerup", "pointercancel"].forEach(t => removeEventListener(t, stop, true));
    setInk(file, [...inkOf(file), { t: "pen", c: color, p }]);
  };
  addEventListener("pointermove", move, true);
  ["pointerup", "pointercancel"].forEach(t => addEventListener(t, stop, true));
}

/** Фото работы с пометками. Размер считаем сами: повёрнутый лист иначе не вписать. */
function inkSheet(file, url, { turn, full }, onBroken) {
  const canDraw = !!inkFileNow();
  const out = el("div", { className: "inkout" + (canDraw ? " draw" : "") });
  const img = el("img", { src: url, alt: "Работа ученика", draggable: false, onerror: onBroken });
  const sheet = el("div", { className: "inksheet" }, img);
  out.append(sheet);
  img.addEventListener("load", () => {
    const { naturalWidth: w, naturalHeight: h } = img;
    const isSide = turn % 180 !== 0;
    const roomX = isBigPhoto() ? realWidth() - dockedWidth - 28 : panelWidth() - 48;
    const roomY = isBigPhoto() ? realHeight() - 150 : 460;
    const k = full ? 1 : Math.min(roomX / (isSide ? h : w), roomY / (isSide ? w : h), 3);
    out.style.cssText = `width:${(isSide ? h : w) * k}px;height:${(isSide ? w : h) * k}px`;
    sheet.style.cssText = `width:${w * k}px;height:${h * k}px;transform:translate(-50%,-50%) rotate(${turn}deg)`;
    const svg = svgNode("svg", { class: "ink", viewBox: `0 0 1000 ${(1000 * h) / w}` }, ...inkOf(file).map(inkNode));
    sheet.append(svg);
    canDraw && out.addEventListener("pointerdown", e => onInkDown(e, file, out, h / w, turn));
  });
  return out;
}

// ===== src/page/photo-works/send-registry.js =====
/**
 * Запись в реестр: добавить фото, отправить пометки и отметки.
 *
 * Порядок важен: МЭШ при любой замене фото сбрасывает отметку за работу. Поэтому сначала фото, потом отметка, а стоявшую
 * раньше возвращаем. Верим журналу: каждую отметку ищем в нём, а не в ответе МЭШ. Вслепую ничего не повторяем.
 */

/** Стоявшие отметки, которые МЭШ снял вместе со старым фото, ставим заново. was — [{ workId, sid, v, comment, … }]. */
async function restoreWorkMarks(lesson, form, theme, was) {
  if (!was.length) {
    return [];
  }
  const now = await readDigitalMarks(lesson.id, form.id);
  const gone = was.filter(m => !now[m.sid]);
  for (const m of gone) {
    await postWorkMark(m.workId, workMarkBody(lesson, form, theme, m)).catch(() => {});
  }
  const after = gone.length
    ? await readBack(
        "отметки после замены фото",
        () => readDigitalMarks(lesson.id, form.id),
        by => gone.every(m => by[m.sid]),
      )
    : now;
  return was.filter(m => !after[m.sid]);
}

const workMarkBody = (lesson, form, theme, { sid, v, comment }) =>
  markBody({ lid: lesson.id, sid, v, form: form.id, gs: form.gs, theme, comment });

/** Добавить ученику фото с компьютера: уходят сразу. */
async function addPhotos(x, row, list) {
  const files = [...list];
  const have = row.work ? row.work.files.length : 0;
  const bad = files.find(f => !/\.(png|jpe?g)$/i.test(f.name) || f.size > PHOTO_MAX);
  const refusal = bad
    ? `«${bad.name}» не подойдёт: МЭШ берёт JPG и PNG до 20 МБ.`
    : have + files.length > PHOTOS_PER_PUPIL
      ? `МЭШ хранит до ${PHOTOS_PER_PUPIL} фото на ученика, сейчас их ${have}.`
      : "";
  if (!files.length || state.busy) {
    return;
  }
  if (refusal) {
    state.message = { bad: 1, t: refusal };
    return render();
  }
  state.busy = true;
  state.message = null;
  const { lesson, form } = x;
  try {
    const { theme } = await prepareLesson(lesson);
    const workId = row.workId || (await createPhotoWork(lesson, row.pupil));
    const ready = [];
    for (const [k, file] of files.entries()) {
      state.progressText = `Загружаю фото ${k + 1} из ${files.length}…`;
      render();
      ready.push({ ...(await storePhoto(workId, file, core.safeFileName(file.name))), order_number: have + k + 1 });
    }
    await registryApi("POST", `/files/by_student_work/${workId}`, { files: ready });
    const now = await readWorkFiles(workId);
    if (!ready.every(f => now.some(n => n.uuid === f.file_uuid))) {
      throw new MeshError("МЭШ принял фото, но в реестре их нет", 400);
    }
    const { stands } = row;
    const lost = await restoreWorkMarks(
      lesson,
      form,
      theme,
      stands ? [{ workId, sid: row.pupil.id, v: stands.v, comment: row.comment }] : [],
    );
    state.message = lost.length
      ? {
          bad: 1,
          diag: 1,
          t: `Фото добавлены, но МЭШ снял отметку ${stands.v}: ${row.pupil.name}. Поставь её ещё раз.`,
        }
      : { t: `✓ ${row.pupil.name}: фото добавлено` };
  } catch (e) {
    state.message = { bad: 1, diag: 1, t: `${row.pupil.name}: ${e.message}` };
  }
  await afterRegistryWrite(lesson);
}

/** Выбрать файлы и добавить. */
function pickPhotos(x, row) {
  el("input", {
    type: "file",
    multiple: true,
    accept: "image/png,image/jpeg",
    onchange: e => addPhotos(x, row, e.target.files),
  }).click();
}

async function afterRegistryWrite(lesson) {
  state.busy = false;
  state.progressText = null;
  registryBook[lesson.id] && (registryBook[lesson.id].p = null);
  await Promise.all([loadRegistry(lesson), loadMarks(lesson.id).catch(() => {})]);
  render();
}

/** Одно фото с пометками вместо прежнего. Оригинал МЭШ хранит сам. */
async function sendInk(workId, file, turn) {
  const known = fileUrls.get(file.id);
  const blob = known && known.url ? await (await nativeFetch(known.url)).blob() : await fetchRegistryPhoto(file);
  const name = file.name.replace(/\.[^.]*$/, "") + ".jpg";
  const ready = await photoWithInk(blob, inkOf(file), turn);
  const stored = await storePhoto(workId, ready, name);
  await registryApi("PUT", `/files/by_student_work/${workId}`, {
    files: [{ original_file_uuid: file.original, order_number: file.order, ...stored }],
  });
  const now = await readWorkFiles(workId);
  if (!now.some(f => f.uuid === stored.file_uuid)) {
    throw new MeshError("МЭШ принял фото с пометками, но в реестре его нет", 400);
  }
  saveRegistryDraft(inkKey(file), { ink: [] }); // пометки теперь на самом фото
  inkHistory.delete(file.id);
}

/** Отправить фото с пометками и отметки учеников из rows. */
async function sendRegistry(x, rows) {
  if (state.busy || state.loading || !rows.length) {
    return;
  }
  state.busy = true;
  state.message = null;
  const { lesson, form } = x;
  const bad = [];
  const sent = []; // чьи отметки ищем в журнале
  const kept = []; // стояли раньше, после замены фото проверяем
  let photos = 0;
  let failure = null;
  try {
    await allWritesDone();
    const { theme } = await prepareLesson(lesson);
    if (!theme) {
      throw new MeshError("в расписании МЭШ не указана тема урока. Поставь одну отметку в самом МЭШ, потом повтори");
    }
    for (const [k, r] of rows.entries()) {
      state.progressText = `Отправляю ${k + 1} из ${rows.length}…`;
      render();
      try {
        for (const file of r.inked) {
          await sendInk(r.workId, file, photoTurns.get(file.id) || 0);
          photos++;
        }
        const mark = { workId: r.workId, sid: r.pupil.id, name: r.pupil.name, comment: r.comment };
        const stands =
          r.stands && (r.inked.length ? (await readDigitalMarks(lesson.id, form.id))[r.pupil.id] : r.stands);
        if (r.target && stands) {
          const body = { ...workMarkBody(lesson, form, theme, { ...mark, v: r.target }), id: stands.id };
          await api("PUT", `${CORE_API}/marks/${stands.id}`, { body });
          sent.push({ ...mark, v: r.target });
        } else if (r.target) {
          await postWorkMark(r.workId, workMarkBody(lesson, form, theme, { ...mark, v: r.target }));
          sent.push({ ...mark, v: r.target, isAdded: true });
        } else if (r.stands) {
          kept.push({ ...mark, v: r.stands.v });
        }
      } catch (e) {
        bad.push(`${r.pupil.name}: ${e.message}`);
        if (e.status === 401 || e.status === 0) {
          throw e;
        }
      }
    }
  } catch (e) {
    failure = e;
  }
  const done = [];
  try {
    const isThere = by => sent.every(m => by[m.sid] && by[m.sid].v === m.v);
    const now = await readBack("отметки за фото", () => readDigitalMarks(lesson.id, form.id), isThere);
    for (const m of sent) {
      const got = now[m.sid];
      got && got.v === m.v ? done.push({ ...m, id: got.id }) : bad.push(`${m.name}: отметки в журнале нет`);
    }
    if (kept.length) {
      const { theme } = await prepareLesson(lesson);
      const lost = await restoreWorkMarks(lesson, form, theme, kept);
      bad.push(...lost.map(m => `${m.name}: МЭШ снял отметку ${m.v} вместе со старым фото`));
    }
  } catch (e) {
    failure = failure || e;
  }
  const added = done.filter(m => m.isAdded).map(m => m.id);
  if (added.length) {
    state.undoStack.push({ lid: lesson.id, ids: added, marks: [], t: `${x.title}, отметок: ${added.length}` });
  }
  const keys = done.map(m => x.key + "|" + m.sid);
  forgetChoices(keys);
  keys.forEach(keepRegistryChoice);
  const parts = [done.length > 0 && `отметок ${done.length}`, photos > 0 && `фото с пометками ${photos}`];
  const t = [
    parts.some(Boolean) && `✓ ${x.title}: ${parts.filter(Boolean).join(", ")}`,
    failure && `${failure.message}.`,
    bad.length > 0 && `Не получилось: ${bad.join("; ")}`,
  ];
  const isBad = !!failure || bad.length > 0;
  state.message = { bad: isBad, diag: isBad, reload: done.length > 0, t: t.filter(Boolean).join("\n") };
  await afterRegistryWrite(lesson);
}

// ===== src/page/photo-works/registry-view.js =====
/**
 * Фото работ в открытом уроке: ряд кнопок над списком, фотоаппарат у фамилии и отметки, которые ждут фото.
 */

/** Что сказать и чем заняться над списком, если к виду работы нужны фото или они уже есть. */
function registryBar(L, form) {
  const warning = photoWarning(form);
  const isStrict = !!form && core.needsPhoto(form.name);
  if (isStrict && !isRegistryKnown()) {
    return el(
      "div",
      { className: "msg warn" },
      el(
        "div",
        {},
        `📷 К виду «${form.name}» нужны фото работ. Открой один раз «Реестр фото работ» в МЭШ и любую работу в нём: я запомню, где лежат фото, и покажу их здесь.`,
      ),
      el("button", { style: "margin-top:6px", onclick: () => location.assign(REGISTRY_PAGE) }, "Открыть реестр"),
    );
  }
  const x = registryPart(L);
  if (!x) {
    const book = isStrict ? registryOf(L) : null;
    return book && book.err
      ? el(
          "div",
          { className: "msg warn" },
          el("div", {}, `Фото работ не прочитались: ${book.err}.`),
          el("button", { style: "margin-top:6px", onclick: () => loadRegistry(L) }, "Прочитать ещё раз"),
        )
      : book
        ? el("div", { className: "s" }, "Смотрю фото работ…")
        : warning && el("div", { className: "msg warn" }, warning);
  }
  const rows = registryRows(x);
  const photos = rows.filter(r => r.work);
  if (!photos.length && !x.isStrict) {
    return null;
  }
  const isLocked = rows.length > 0 && rows.every(r => r.locked);
  return isLocked
    ? el("div", { className: "s" }, "МЭШ закрыл этот урок: фото можно только смотреть.")
    : !photos.length && el("div", { className: "s" }, "Фото пока нет. Нажми на фотоаппарат у фамилии и добавь.");
}

/** «Поставить: 3» справа вверху — там же, где на проверке ДЗ. */
function sendPhotosButton(L) {
  const x = registryPart(L);
  const rows = x ? registryRows(x) : [];
  const send = rows.filter(r => r.isNew);
  return (
    rows.some(r => r.work && !r.locked) &&
    el(
      "button",
      {
        className: send.length ? "go" : "",
        disabled: !send.length || state.busy || state.loading,
        title: send.length ? "Отправить фото с пометками и отметки" : "Пометок и отметок к отправке нет",
        onclick: () => sendRegistry(x, send),
      },
      state.busy && state.progressText ? "Ставлю…" : send.length ? `Поставить: ${send.length}` : "Поставить",
    )
  );
}

/** Под списком, как на проверке ДЗ: открыть работы крупно, одну за другой. */
function photosInRowButton(x) {
  const sent = registryRows(x).filter(r => r.work);
  return sent.length > 0 && worksInRowButton(x, sent);
}

/** Фотоаппарат у фамилии. Зелёный — проверено, синий — ждёт, оранжевый — фото нет. */
function photoBadge(x, r) {
  if (!r.work && !x.isStrict) {
    return null;
  }
  const n = r.work ? r.work.files.length : 0;
  const text = !n
    ? r.locked
      ? "фото нет, урок закрыт"
      : "фото нет. Нажми, чтобы добавить"
    : `фото: ${n}. ${r.isDone ? "Проверено" : r.locked ? "Урок закрыт" : "Ждёт проверки"}`;
  return el(
    "button",
    {
      className: "cam " + (!n ? "no" : r.isDone ? "ok" : "wait") + (r.isNew ? " new" : ""),
      "aria-label": `${r.pupil.name}: ${text}`,
      title: text[0].toUpperCase() + text.slice(1) + (r.isNew ? ". Есть неотправленное" : ""),
      disabled: state.busy || (!n && r.locked),
      onclick: () => (n ? openViewer(x, r.pupil.id) : pickPhotos(x, r)),
    },
    n ? [icon("camera"), String(n)] : icon("cameraplus"),
  );
}

/** Отметка 5 4 3 2 за работу с фото. Уходит сразу, как и в других столбцах, но через реестр. */
function registryMarkButton(x, r, g) {
  const v = String(g);
  const isOn = !!r.stands && r.stands.v === v;
  const isKept = state.checkChoice[rowKey(x, r.pupil)] === v;
  const noPhoto = !r.work && !r.stands;
  return el(
    "button",
    {
      className: (isOn ? "sel" : "") + (isKept ? " kept" : ""),
      "aria-pressed": String(isOn),
      "aria-label": `${r.pupil.name}: ${v}`,
      title: noPhoto
        ? "Сначала фото: нажми на фотоаппарат"
        : isOn
          ? "Стоит. Нажми, чтобы убрать"
          : isKept
            ? "Выбрана, в МЭШ её ещё нет"
            : r.stands
              ? `Поставить вместо ${r.stands.v}`
              : "Нажми, чтобы поставить",
      disabled: noPhoto || r.locked || state.busy || state.loading || !isLessonLoaded(x.lesson.id),
      onclick: () => {
        if (isOn) {
          return toggleMark(r.pupil, g);
        }
        if (!r.workId) {
          return toggleMark(r.pupil, g); // отметка стоит без фото: обычный путь
        }
        chooseMark(x, r, v);
        sendRegistry(x, [registryRows(x).find(q => q.pupil.id === r.pupil.id)]);
      },
    },
    v,
  );
}

/** «5 всем»: сначала список, как и в других столбцах. Только тем, у кого есть фото и нет отметки. */
function askPhotosForAll(x, g) {
  state.photosForAll = { key: x.key, g: String(g) };
  state.message = null;
  render();
}

function photosForAllCard(x, g) {
  const rows = registryRows(x);
  const away = absences[x.lesson.id] || {};
  const open = rows.filter(r => r.work && !r.isDone && !r.locked);
  const ready = open.filter(r => !away[r.pupil.id]);
  const gone = open.filter(r => away[r.pupil.id]);
  const none = rows.filter(r => !r.work && !r.isDone);
  const close = () => {
    state.photosForAll = null;
  };
  return el(
    "div",
    { className: "card set" },
    el("div", { className: "ln done" }, el("span", {}, `Всем, у кого есть фото: ${ready.length}`), el("b", {}, g)),
    ready.length > 0 && el("div", { className: "s" }, ready.map(r => r.pupil.name).join(", ")),
    gone.length > 0 &&
      el("div", { className: "s" }, `Нет на уроке, пропускаю: ${gone.map(r => r.pupil.name).join(", ")}`),
    none.length > 0 &&
      el("div", { className: "s" }, `Без фото, им не ставлю: ${none.map(r => r.pupil.name).join(", ")}`),
    el(
      "div",
      { className: "row pair" },
      el(
        "button",
        {
          className: "go",
          disabled: !ready.length || state.busy || state.loading,
          onclick: () => {
            close();
            ready.forEach(r => state.checkChoice[rowKey(x, r.pupil)] === g || chooseMark(x, r, g));
            const ids = new Set(ready.map(r => r.pupil.id));
            sendRegistry(
              x,
              registryRows(x).filter(r => ids.has(r.pupil.id)),
            );
          },
        },
        `Поставить: ${ready.length}`,
      ),
      el(
        "button",
        {
          onclick: () => {
            close();
            render();
          },
        },
        "Отмена",
      ),
    ),
  );
}

/** Под списком «Работы закончились»: кого забыли. */
function registryDoneNote(x) {
  const names = list => list.map(r => r.pupil.name.split(" ")[0]).join(", ");
  const rows = registryRows(x);
  const none = rows.filter(r => !r.work && !r.isDone);
  const left = rows.filter(r => r.isUnseen && !r.isNew);
  const t = [x.isStrict && none.length && `Без фото: ${names(none)}.`, left.length && `Без отметки: ${names(left)}.`];
  return t.some(Boolean) && el("div", { className: "s" }, t.filter(Boolean).join(" "));
}

/** Вместо списка класса: открытая работа или «Работы закончились». null — обычный список. */
function registryScreen(L) {
  const viewing = viewerNow();
  if (viewing && viewing.x.id === "registry") {
    return viewerPanel(viewing);
  }
  const all = state.photosForAll;
  const part = all && all.key === registryKey(L) && !state.busy ? registryPart(L) : null;
  if (part && part.isStrict) {
    return photosForAllCard(part, all.g);
  }
  const x = state.checkDone === registryKey(L) && !state.busy ? registryPart(L) : null;
  const send = x ? registryRows(x).filter(r => r.isNew) : [];
  return send.length ? checkDoneCard(x, send) : null;
}

// ===== src/page/homework/check-deals.js =====
/**
 * Дела с проверкой: ЦДЗ без отметок, непросмотренные работы, досдавшие и отметки, которые выбрали, но не отправили.
 */

/** Открыть урок сразу на «Проверить». */
async function openCheck(gid, day, lesson, part) {
  state.tab = "les";
  state.viewer = state.checkPupil = null;
  state.checkPart = part;
  state.homeworkOpen = {};
  state.checkIfAny = false;
  state.checkOnly = null;
  state.checkOpen = gid + "|" + day;
  await (state.day === day && lessonById(lesson.id)
    ? selectLesson(lesson.id)
    : openDay(day, lesson.id, false, lesson.group));
  const L = lessonById(lesson.id);
  L && openJournal(L);
}

/** Сколько отметок выбрано к уроку, но ещё не отправлено. part — "photo" или пусто. */
const unsentChoices = (key, part) =>
  Object.entries(state.checkChoice).filter(
    ([k, v]) => v && k.startsWith(key + "|") && k.startsWith(key + "|photo|") === (part === "photo"),
  ).length;

const dealHides = day => [
  ["Завтра", today()],
  ["Убрать", shiftDay(day, WORKS_BEFORE + 1)],
];

function digitalDeal(x) {
  const rows = checkRows(x);
  const at = digitalAutoAt(x);
  const unseen = rows.filter(r => r.isUnseen).length;
  const place = at && at > nowText() ? 0 : rowsToSend(x).filter(r => !r.stands).length;
  const late = rows.filter(r => r.late).length;
  const what = [place && `поставить ${place}`, unseen && `посмотреть ${unseen}`, late && `досдали ${late}`].filter(
    Boolean,
  );
  return (
    what.length > 0 && {
      key: `digital|${x.key}|${place}|${unseen}|${late}`,
      cls: classLabel(x.lesson.group),
      title: `ЦДЗ: ${what.join(", ")}`,
      note: `к уроку ${dayShort(x.day)}`,
      action: "Открыть",
      run: () => openCheck(x.gid, x.day, x.lesson, "digital"),
      hides: dealHides(x.day),
    }
  );
}

function worksDeal(w) {
  const key = w.gid + "|" + w.to;
  const digital = digitalBook.find(x => x.key === key);
  const own = digital ? w.ordinary : w.sent;
  const unseen = own.filter(
    s => s.status === TO_CHECK && !isWorkSeen(s) && !(w.marked || []).includes(String(s.sid)),
  ).length;
  const unsent = unsentChoices(key, "photo");
  const lesson = (unseen || unsent) && lessonOn(w.gid, w.to);
  return (
    lesson && {
      key: `works|${key}|${unseen}|${unsent}`,
      cls: classLabel(lesson.group),
      title: unseen ? `Прислали ДЗ: ${unseen}` : `Отметки не отправлены: ${unsent}`,
      note: `к уроку ${dayShort(w.to)}`,
      action: "Открыть",
      run: () => openCheck(w.gid, w.to, lesson, "photo"),
      hides: dealHides(w.to),
    }
  );
}

const checkDeals = () => {
  const isRecent = day => day >= shiftDay(today(), -WORKS_BEFORE);
  return [
    ...digitalBook.filter(x => x.form && isDigitalLessonOver(x) && isRecent(x.day)).map(digitalDeal),
    ...((worksBook || {}).list || []).filter(w => isRecent(w.to)).map(worksDeal),
  ].filter(Boolean);
};

// ===== src/page/homework/ready-homework.js =====
/**
 * «Взять готовое» и «Ещё классам» на экране «Задать ДЗ».
 * Параллель проходит тему в разные недели, поэтому готовое берём из уже заданного за всё время, а не только за эту неделю.
 */

const READY_SHOWN = 8;
const gradeOf = group => (core.classOf(group) || "").split("-")[0];

/** Свои группы той же параллели и предмета: [{ gid, group, next — урок, к которому задавать }]. */
function sameParallel(l) {
  const by = new Map();
  for (const i of (scheduleAround().d || []).filter(x => !isGivenAway(x) && !isSubstitution(x))) {
    const isIt =
      String(i.group_id) !== String(l.groupId) &&
      i.subject_id === l.subjectId &&
      gradeOf(i.group_name) === gradeOf(l.group);
    if (isIt) {
      const known = by.get(String(i.group_id)) || { gid: i.group_id, group: i.group_name, next: null };
      const isNext = dayOfItem(i) > today() && (!known.next || dayOfItem(i) < dayOfItem(known.next));
      by.set(String(i.group_id), isNext ? { ...known, next: i } : known);
    }
  }
  return [...by.values()].sort((a, b) => a.group.localeCompare(b.group, "ru"));
}

/** Что уже задавала другим классам параллели: новые сверху, одинаковые тексты один раз. */
function readyList(l) {
  const groups = knownGroups();
  const seen = new Set();
  return allHomeworks
    .filter(
      w =>
        String(w.group_id) !== String(l.groupId) &&
        w.subject_id === l.subjectId &&
        groups.has(String(w.group_id)) &&
        gradeOf(groups.get(String(w.group_id))) === gradeOf(l.group),
    )
    .map(w => {
      const entries = withoutDeleted(w.homework_entries).filter(e => !isDigitalEntry(e));
      return {
        id: w.id,
        cls: classLabel(groups.get(String(w.group_id))),
        day: core.isoDate(w.date_assigned_on),
        text: entries
          .map(e => String(e.description || "").trim())
          .filter(Boolean)
          .join("; "),
        files: entries.flatMap(e => withoutDeleted(e.attachments)).filter(f => f.path),
      };
    })
    .filter(x => x.text)
    .sort((a, b) => b.day.localeCompare(a.day))
    .filter(x => !seen.has(core.norm(x.text)) && seen.add(core.norm(x.text)));
}

/** Взять текст и файлы. Файлы скачиваем и прикладываем заново, как если бы их выбрали с компьютера. */
async function takeReady(l, x) {
  saveDraft(l.groupId, x.text);
  state.readyOpen = null;
  state.message = null;
  homeworkFiles[l.groupId] = [];
  render();
  const missed = [];
  for (const f of x.files) {
    state.message = { t: `Беру файл «${f.file_file_name}»…` };
    render();
    try {
      const blob = await fetchFile({ path: f.path, size: f.file_file_size });
      homeworkFiles[l.groupId].push(new File([blob], f.file_file_name, { type: f.file_content_type || blob.type }));
    } catch {
      missed.push(f.file_file_name);
    }
  }
  state.message = missed.length
    ? { warn: 1, t: `Текст взяла, а файл не скачался: ${missed.join(", ")}. Приложи его сама.` }
    : null;
  render();
}

function readyHomework(l) {
  ensureWorks();
  const list = readyList(l);
  if (!list.length) {
    return null;
  }
  const open = state.readyOpen === l.groupId;
  return el(
    "div",
    {},
    el(
      "button",
      {
        className: "link",
        "aria-expanded": String(open),
        onclick: () => {
          state.readyOpen = open ? null : l.groupId;
          render();
        },
      },
      `${open ? "▴" : "▾"} Взять готовое из параллели`,
    ),
    open &&
      list
        .slice(0, READY_SHOWN)
        .map(x =>
          el(
            "button",
            { className: "ready", title: x.text, onclick: () => takeReady(l, x) },
            el("small", {}, `${x.cls}, ${dayShort(x.day)}${x.files.length ? ` 📎${x.files.length}` : ""}`),
            el("span", {}, x.text),
          ),
        ),
  );
}

/** Уроки классов, которым задаём то же самое. */
function lessonsAlsoFor(l) {
  const chosen = (state.alsoFor[l.groupId] || []).map(String);
  return sameParallel(l)
    .filter(x => x.next && chosen.includes(String(x.gid)))
    .map(x => lessonsFromSchedule([x.next])[0]);
}

/** Задать класс и отмеченные вместе с ним. Файлы у всех одни. */
function assignWithOthers(l, text, to) {
  const others = lessonsAlsoFor(l);
  others.forEach(x => (homeworkFiles[x.groupId] = homeworkFiles[l.groupId]));
  assignHomework([l, ...others], () => text, to);
}

function alsoForClasses(l) {
  const list = sameParallel(l).filter(x => x.next);
  if (!list.length) {
    return null;
  }
  const chosen = (state.alsoFor[l.groupId] || []).map(String);
  return el(
    "div",
    { className: "cols" },
    el("span", { className: "s" }, "Ещё классам:"),
    list.map(x => {
      const on = chosen.includes(String(x.gid));
      return el(
        "button",
        {
          className: on ? "sel" : "",
          "aria-pressed": String(on),
          title: `${x.group}. Задам к ближайшему уроку этого класса`,
          onclick: () => {
            state.alsoFor = {
              ...state.alsoFor,
              [l.groupId]: on ? chosen.filter(g => g !== String(x.gid)) : [...chosen, String(x.gid)],
            };
            render();
          },
        },
        `${classLabel(x.group)} на ${dayShort(dayOfItem(x.next)).replace(/^[^,]*, /, "")}`,
      );
    }),
  );
}

// ===== src/page/learning-actions/questionnaire.js =====
/**
 * Анкета МЭШ «Учебные умения»: вопросы, ответы, готовые наборы и их редактор.
 */

const LEARNING_GROUPS = [
  ["Самоорганизация", ["Систематически выполняет домашние задания", "Выполняет задания в срок"]],
  ["Самообразование", ["Интересуется вопросами за рамками школьной программы", "Интересуется более сложными задачами"]],
  [
    "Саморегуляция",
    ["Работает внимательно", "Оценивает свою работу и результаты объективно", "Регулирует свое поведение"],
  ],
  ["Коммуникация", ["Умеет слушать собеседника", "Общается вежливо", "Уверенно выступает перед аудиторией"]],
];

const LEARNING_QUESTIONS = LEARNING_GROUPS.flatMap(x => x[1]);
const LEARNING_ANSWERS = ["Почти никогда", "Редко", "Часто", "Почти всегда", "Затрудняюсь ответить"];

/**
 * Готовые наборы: номера ответов из LEARNING_ANSWERS, по одному на вопрос. Порядок важен для suggestedPreset:
 * от лучшего к слабому. why — почему набор не одинаковый, это видит учитель в «Что в наборах?».
 */
const DEFAULT_PRESETS = [
  { n: "Всё отлично", a: [3, 3, 3, 3, 3, 3, 3, 3, 3, 3] },
  { n: "В целом хорошо", a: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2] },
  {
    n: "Есть трудности",
    a: [1, 1, 1, 1, 1, 1, 1, 2, 2, 1],
    why: "Трудности с учёбой не значат, что ученик невежлив.",
  },
  {
    n: "Затрудняюсь",
    a: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
    why: "Для тех, кто почти не был на уроках: судить не по чему, каким бы ни был средний балл.",
  },
];

/** Номер ответа «Затрудняюсь ответить». */
const UNSURE = 4;
const isUnsurePreset = x => x.a.every(k => k === UNSURE);

/**
 * Средний балл, начиная с которого предлагаем первый и второй набор; ниже — третий.
 * Границы те же, что у пятёрки и четвёрки за период: анкета не должна спорить с отметкой.
 */
const presetLimits = () => [4 + roundingThreshold(), 3 + roundingThreshold()];

/** Наборы учителя или исходные. Сохранённым до версии 0.29 добавляем «Затрудняюсь ответить», его тогда не было. */
const presets = () => {
  const { udSets, udVersion } = settings.get();
  const all = udSets && (udVersion || udSets.some(isUnsurePreset)) ? udSets : null;
  return (
    all || [...(udSets || DEFAULT_PRESETS.filter(x => !isUnsurePreset(x))), DEFAULT_PRESETS.find(isUnsurePreset)]
  ).map(x => ({ n: x.n, a: [...x.a] }));
};

/** Наборы, которые предлагаются по среднему баллу: [{ preset, index }]. */
const gradedPresets = () =>
  presets()
    .map((preset, index) => ({ preset, index }))
    .filter(x => !isUnsurePreset(x.preset));

const normalizeText = t =>
  String(t || "")
    .replace(/[\u00a0\s]+/g, " ")
    .trim()
    .toLowerCase()
    .replace(/ё/g, "е");

/** Изменить наборы и сохранить их в настройках. */
function updatePresets(change) {
  const o = settings.get();
  const all = presets();
  change(all);
  o.udSets = all;
  o.udVersion = 1;
  settings.set(o);
  render();
}

const isEditingPresets = () => state.presetEditing !== undefined && state.presetEditing !== null;

/** Верх карточки у формы МЭШ: сама анкета или, пока их правят, наборы. */
const surveyTitle = () =>
  isEditingPresets()
    ? screenTitle("Наборы ответов", () => {
        state.presetEditing = null;
        render();
      })
    : el("b", {}, "Учебные умения");

/** Ссылка под списком: нужна редко, поэтому не вверху. */
const presetEditorLink = () =>
  !isEditingPresets() &&
  el(
    "button",
    {
      className: "link",
      style: "align-self:flex-start",
      onclick: () => {
        state.presetEditing = 0;
        render();
      },
    },
    "Изменить наборы ответов",
  );

/** Все вопросы по разделам, у каждого список ответов. on(номер вопроса, номер ответа). */
const questionRows = (chosen, on) =>
  LEARNING_GROUPS.map(([group, questions]) => [
    el("div", { className: "s" }, group),
    questions.map(question => {
      const k = LEARNING_QUESTIONS.indexOf(question);
      const list = selectBox(
        [...(chosen[k] < 0 ? [[-1, "Выбери"]] : []), ...LEARNING_ANSWERS.map((t, n) => [n, t])],
        chosen[k],
        v => +v >= 0 && on(k, +v),
        question,
      );
      return el("div", { className: "udq" }, el("span", {}, question), list);
    }),
  ]);

/** Редактор наборов: название и ответ на каждый вопрос. */
function presetEditor() {
  const sets = presets();
  const ed = state.presetEditing;
  const keep = updatePresets;
  return [
    el(
      "div",
      { className: "row" },
      sets.map((x, k) =>
        el(
          "button",
          {
            className: k === ed ? "udon" : "",
            onclick: () => {
              state.presetEditing = k;
              render();
            },
          },
          x.n,
        ),
      ),
      sets.length < 8 &&
        el(
          "button",
          {
            onclick: () => {
              state.presetEditing = sets.length;
              keep(a => a.push({ n: "Набор " + (a.length + 1), a: [...a[Math.min(ed, a.length - 1)].a] }));
            },
          },
          "+ набор",
        ),
    ),
    el("input", {
      type: "text",
      className: "spare",
      "aria-label": "Название набора",
      value: sets[ed].n,
      onchange: e => {
        const v = e.target.value.trim();
        if (v) {
          keep(a => {
            a[ed].n = v;
          });
        }
      },
    }),
    el(
      "div",
      { className: "udq" },
      el("b", {}, "Все вопросы сразу"),
      selectBox(
        [["", "Выбери ответ…"], ...LEARNING_ANSWERS.map((t, n) => [n, t])],
        "",
        v =>
          v !== "" &&
          keep(a => {
            a[ed].a = LEARNING_QUESTIONS.map(() => +v);
          }),
        "Все вопросы сразу",
      ),
    ),
    questionRows(sets[ed].a, (k, answer) =>
      keep(a => {
        a[ed].a[k] = answer;
      }),
    ),
    sets.length > 1 &&
      el(
        "button",
        {
          onclick: () => {
            state.presetEditing = 0;
            keep(a => a.splice(ed, 1));
          },
        },
        "Удалить этот набор",
      ),
    settings.get().udSets &&
      el(
        "button",
        {
          onclick: () => {
            const o = settings.get();
            delete o.udSets;
            delete o.udVersion;
            settings.set(o);
            state.presetEditing = 0;
            render();
          },
        },
        "Вернуть исходные наборы",
      ),
  ];
}

/** Состав набора словами: самый частый ответ и вопросы, где он другой. */
function describePreset({ a }) {
  const count = k => a.filter(x => x === k).length;
  const main = a.reduce((best, x) => (count(x) > count(best) ? x : best), a[0]);
  const other = LEARNING_ANSWERS.map((answer, k) => ({
    answer,
    questions: LEARNING_QUESTIONS.filter((_, q) => k !== main && a[q] === k),
  })).filter(x => x.questions.length);
  if (!other.length) {
    return `на все вопросы «${LEARNING_ANSWERS[main]}».`;
  }
  const list = other.map(x => x.questions.map(q => `«${q}»`).join(", ") + ` — «${x.answer}»`);
  return `«${LEARNING_ANSWERS[main]}», но ${list.join("; ")}.`;
}

/** Пояснение к набору, пока учитель не поменял в нём ответы. */
function presetReason({ n, a }) {
  const original = DEFAULT_PRESETS.find(x => x.n === n && x.a.join() === a.join());
  return (original && original.why) || "";
}

/** Что в наборах и как они предлагаются по среднему баллу. Показывает инструкция. */
function presetsHelp() {
  const sets = presets();
  const graded = gradedPresets().map(x => x.preset);
  const limits = presetLimits();
  const suggested = limits.map((limit, k) => [limit, graded[k]]).filter(([, x]) => x);
  const lowest = graded[Math.min(limits.length, graded.length - 1)];
  return [
    sets.map(x => el("div", { className: "s" }, el("b", {}, x.n), `: ${describePreset(x)} ${presetReason(x)}`)),
    lowest &&
      el(
        "div",
        { className: "s" },
        "Набор предлагается по среднему баллу: " +
          suggested.map(([limit, x]) => `от ${formatAverage(limit)} — «${x.n}»`).join(", ") +
          `, ниже — «${lowest.n}». Границы те же, что у пятёрки и четвёрки за период, их можно поменять в настройках.`,
      ),
  ];
}

// ===== src/page/learning-actions/learning-form.js =====
/**
 * Форма МЭШ «Оценить учебные умения» в конце периода.
 * Устройство формы (подписи с data-type="radio" и кнопка сохранения) взято из генератора закладок коллеги.
 * Программа только нажимает ответы в открытой форме. Сохраняет учитель, по одному ученику.
 */

// открытая форма: { rows: вопрос → подписи, who, save }
let learningForm = null;
const learningRequests = [];

/** Найти открытую форму и ученика, которого оценивают. */
function findLearningForm() {
  const blocks = new Set();
  for (const x of document.querySelectorAll('label [data-type="radio"]')) {
    const l = x.closest("label");
    if (l && l.parentElement && l.getClientRects().length) {
      blocks.add(l.parentElement);
    }
  }
  const rows = new Map();
  let box = null;
  for (const b of blocks) {
    const labels = [...b.children].filter(e => e.tagName === "LABEL");
    const head = [...b.children]
      .filter(e => e.tagName !== "LABEL")
      .map(e => e.textContent)
      .join(" ");
    const k = LEARNING_QUESTIONS.findIndex(q => normalizeText(head).includes(normalizeText(q)));
    if (k >= 0 && labels.length > 1 && !rows.has(k)) {
      rows.set(k, labels);
      box = box || b;
    }
  }
  if (rows.size < 3) {
    return null;
  }
  // ученик: ближайший общий блок, где есть имя ровно одного человека из твоих классов
  const all = [
    ...new Map(
      Object.values(rosters)
        .flat()
        .map(x => [String(x.id), x]),
    ).values(),
  ];
  let who = null;
  for (let e = box; e && e !== document.documentElement; e = e.parentElement) {
    const t = normalizeText(e.textContent);
    const hit = all.filter(x => {
      const [f, n] = normalizeText(x.name).split(" ");
      return n && t.includes(f + " " + n);
    });
    if (hit.length) {
      if (new Set(hit.map(x => normalizeText(x.name))).size === 1) {
        who = hit[0];
      }
      break;
    }
  }
  const save = document.querySelector('button[data-test-component$="footerSidePage-actionBarPrimaryButton"]');
  return { rows, who, save, key: rows.size + "|" + (who ? who.id : "") + "|" + (save ? +!save.disabled : "-") };
}

/** Следить, открыта ли форма. */
function watchLearningForm() {
  const f = findLearningForm();
  const was = learningForm ? learningForm.key : null;
  if (learningForm && f && learningForm.key.split("|")[1] !== f.key.split("|")[1]) {
    state.learningFilled = null;
  }
  learningForm = f;
  if (!f) {
    state.learningFilled = null;
  }
  if (f && !f.who && !state.myClasses && isLoggedIn() && !state.loading) {
    loadMyClasses();
  } // в выходной списки классов ещё не загружены
  if (state.open && (f ? f.key : null) !== was) {
    render();
  }
}

/** Нажать ответы набора. */
function fillLearningForm(set) {
  learningForm = findLearningForm();
  if (!learningForm) {
    state.message = { bad: 1, t: "Форма закрылась. Открой её в МЭШ ещё раз." };
    return render();
  }
  let ok = 0;
  const bad = [];
  for (let k = 0; k < LEARNING_QUESTIONS.length; k++) {
    const labels = learningForm.rows.get(k);
    const want = normalizeText(LEARNING_ANSWERS[set.a[k]]);
    if (!labels) {
      bad.push(LEARNING_QUESTIONS[k]);
      continue;
    }
    const l =
      labels.find(x => normalizeText(x.textContent) === want) ||
      labels.find(x => normalizeText(x.textContent).includes(want));
    const dot = l && l.querySelector('[data-type="radio"]');
    if (dot) {
      dot.click();
      ok++;
    } else {
      bad.push(LEARNING_QUESTIONS[k]);
    }
  }
  state.learningFilled = set.n;
  state.message = bad.length
    ? { warn: 1, t: `Отметила ${ok} из ${LEARNING_QUESTIONS.length}. Не нашла в форме: ${bad.join("; ")}.` }
    : { t: `Отметила все ${ok}: «${set.n}». Проверь форму, поправь что нужно и сохрани.` };
  setTimeout(watchLearningForm, 200);
  render();
}

/** Карточка с наборами. */
function learningCard() {
  const sets = presets();
  const q =
    learningForm.who &&
    quarterClasses()
      .map(countsOf)
      .map(c => c && c.by && c.by[learningForm.who.id])
      .find(Boolean);
  const nameOf = learningForm.who ? learningForm.who.name : "ученик из открытой формы";
  return el(
    "div",
    { className: "card udc" },
    surveyTitle(),
    !isEditingPresets()
      ? [
          el(
            "div",
            {},
            nameOf,
            q && q.w ? el("span", { className: "s" }, ` · средний ${formatAverage(q.sum / q.w)}`) : null,
          ),
          el(
            "div",
            { className: "row" },
            sets.map(x =>
              el(
                "button",
                {
                  className: state.learningFilled === x.n ? "udon" : "",
                  "aria-pressed": String(state.learningFilled === x.n),
                  title: LEARNING_GROUPS.map(
                    ([g, qs]) =>
                      g +
                      ": " +
                      [...new Set(qs.map(z => LEARNING_ANSWERS[x.a[LEARNING_QUESTIONS.indexOf(z)]]))].join(", "),
                  ).join("\n"),
                  onclick: () => fillLearningForm(x),
                },
                x.n,
              ),
            ),
          ),
          learningForm.save &&
            state.learningFilled &&
            el(
              "button",
              {
                className: "go",
                disabled: learningForm.save.disabled,
                onclick: () => {
                  const b = findLearningForm();
                  if (b && b.save && !b.save.disabled) {
                    b.save.click();
                    state.message = { t: `Нажала «Сохранить» в МЭШ: ${nameOf}. Убедись, что МЭШ сохранил.` };
                    state.learningFilled = null;
                    setTimeout(watchLearningForm, 800);
                    render();
                  }
                },
              },
              "Сохранить в МЭШ",
            ),
          presetEditorLink(),
        ]
      : presetEditor(),
  );
}

// ===== src/page/learning-actions/attendance.js =====
/**
 * Сколько уроков ученик посетил за период. Нужно анкете «Учебные умения»: кто почти не ходил, о том судить не по чему.
 */

/** Был не больше стольких раз и пропустил больше половины уроков — предлагаем «Затрудняюсь ответить». */
const RARE_VISITS = 2;

/**
 * Посещаемость класса за текущий период: { held, missed: ученик → сколько «Н» }.
 * null — хотя бы один урок не прочитался: по неполным данным не судим.
 */
async function loadAttendance(l) {
  const { from, to } = currentPeriod(l);
  const until = to < today() ? to : today();
  const items = (await loadSchedule({ group_ids: l.groupId, from, to: until })).filter(
    i =>
      String(i.group_id) === String(l.groupId) &&
      !i.cancelled &&
      (dayOfItem(i) < today() || String(i.iso_date_time || "").slice(11, 16) < clockNow()),
  );
  const missed = {};
  const left = items.map(i => i.id);
  let complete = true;
  await Promise.all(
    [1, 2, 3, 4].map(async () => {
      for (let id; complete && (id = left.shift());) {
        const byPupil = await loadAbsences(id);
        if (!byPupil) {
          complete = false;
          return;
        }
        for (const pupilId of Object.keys(byPupil)) {
          missed[pupilId] = (missed[pupilId] || 0) + 1;
        }
      }
    }),
  );
  return complete ? { held: items.length, missed } : null;
}

const clockNow = () => {
  const n = minuteNow();
  return `${pad2(Math.floor(n / 60))}:${pad2(n % 60)}`;
};

/** На скольких уроках ученик был. */
const visitsOf = (attendance, pupil) => attendance.held - (attendance.missed[pupil.id] || 0);

/** Сколько раз ученик был, если он почти не ходил, иначе null. */
function rareVisits(attendance, pupil) {
  if (!attendance) {
    return null;
  }
  const visits = visitsOf(attendance, pupil);
  const missed = attendance.held - visits;
  return visits <= RARE_VISITS && missed > attendance.held / 2 ? visits : null;
}

// ===== src/page/learning-actions/survey-api.js =====
/**
 * Анкета «Учебные умения» через API /api/soft_skills/v1.
 *
 * Номера вопросов идут не подряд (в 7 классе 1–7, 11, 13, 14) и могут зависеть от параллели, поэтому перед отправкой
 * читаем вопросы у МЭШ. Повторная отправка меняет ту же анкету, а не создаёт вторую. Предмета в запросе нет:
 * ученика, который есть в двух группах учителя, оцениваем один раз.
 */

const SURVEY_API = "/api/soft_skills/v1";

/** Данные анкет: группа → { loading, error, periodId, questions, answers, saved }. */
const surveys = {};

/** Анкеты класса за период открытого дня; прочитанные за другую четверть не подходят. */
const surveysOf = l => {
  const data = surveys[l.groupId];
  return data && data.period === periodKey(l) ? data : undefined;
};

const isSurveyRequest = url => isApiUrl(url) && new URL(url, location.href).pathname.startsWith("/api/soft_skills/");

/** Учитель сохранил анкету в самом МЭШ: прочитанное раньше устарело. */
function onSurveySavedInMesh() {
  for (const g of Object.keys(surveys)) {
    if (!surveys[g].loading) {
      delete surveys[g];
    }
  }
}

const parallelOf = l => +l.raw.class_level || +(core.classOf(l.group) || "0").split("-")[0];

/** Номера вопросов и ответов МЭШ в порядке LEARNING_QUESTIONS и LEARNING_ANSWERS. */
async function loadSurveyCatalog(l) {
  const d = await api("GET", SURVEY_API + "/survey/questionsAnswers", { q: { parallel: parallelOf(l) } });
  const questions = (d.question_groups || []).flatMap(g => g.questions || []);
  const answers = d.answers || [];
  // В МЭШ формулировка длиннее, наша — её начало
  const questionIds = LEARNING_QUESTIONS.map(
    t => (questions.find(x => normalizeText(x.question).startsWith(normalizeText(t))) || {}).question_id,
  );
  const answerIds = LEARNING_ANSWERS.map(
    t => (answers.find(x => normalizeText(x.answer) === normalizeText(t)) || {}).answer_id,
  );
  const unknown = questions.filter(x => !questionIds.includes(x.question_id));
  if (questionIds.includes(undefined) || answerIds.includes(undefined) || unknown.length) {
    const example = unknown.length ? ` Например: «${unknown[0].question}».` : "";
    throw new MeshError(`в этой параллели другие вопросы анкеты, я их не знаю.${example}`, 200);
  }
  return { questions: questionIds, answers: answerIds };
}

/** Период анкеты, в который попадает конец четверти или полугодия. */
async function loadSurveyPeriod(l, personId) {
  const d = await api("GET", SURVEY_API + "/periods", { q: { student_person_id: personId } });
  const { to } = currentPeriod(l);
  const period = (d.periods || []).find(x => x.begin_date <= to && to <= x.end_date);
  if (!period) {
    throw new MeshError("МЭШ не показал период анкеты", 200);
  }
  return period.period_id;
}

/** Что уже стоит у ученика: Map «номер вопроса → номер ответа», пустая, если анкеты нет. */
async function readSurvey(personId, periodId) {
  let d;
  try {
    d = await api("GET", SURVEY_API + "/survey/teacherSurvey", {
      q: { student_person_id: personId, period_id: periodId },
    });
  } catch (e) {
    if (e.status === 404) {
      return new Map();
    }
    throw e;
  }
  const rows = ((d && d.teacher_results) || []).flatMap(g => g.questions || []);
  return new Map(rows.filter(x => x.answer_id).map(x => [+x.question_id, +x.answer_id]));
}

/** Прочитать всё для класса: вопросы, период и анкеты учеников. */
async function loadSurveys(l) {
  const g = l.groupId;
  const known = surveysOf(l);
  if (known && known.loading) {
    return;
  }
  const data = (surveys[g] = { loading: true, saved: {}, period: periodKey(l) });
  render();
  try {
    if (!rosters[g]) {
      rosters[g] = await loadRoster(g);
    }
    const pupils = rosters[g].filter(p => p.personId);
    if (!pupils.length) {
      throw new MeshError("МЭШ не отдал номера учеников", 200);
    }
    Object.assign(data, await loadSurveyCatalog(l));
    data.periodId = await loadSurveyPeriod(l, pupils[0].personId);
    data.attendance = await loadAttendance(l).catch(() => null);
    const left = [...pupils];
    await Promise.all(
      [1, 2, 3, 4].map(async () => {
        for (let p; (p = left.shift());) {
          // null — прочитать не удалось: такого ученика не трогаем, чтобы не затереть готовую анкету
          data.saved[p.id] = await readSurvey(p.personId, data.periodId).catch(() => null);
        }
      }),
    );
  } catch (e) {
    data.error = e.message;
  }
  data.loading = false;
  render();
}

/** Сколько вопросов анкеты заполнено: "full", "part", "none" или "unknown". */
function surveyStatus(data, pupil) {
  const saved = data.saved[pupil.id];
  if (!saved) {
    return "unknown";
  }
  const n = data.questions.filter(id => saved.has(id)).length;
  return n === data.questions.length ? "full" : saved.size ? "part" : "none";
}

/** Отправить анкету (вопрос → ответ) и прочитать обратно. Бросает MeshError, если в МЭШ стоит другое. */
async function writeSurvey(data, pupil, wanted) {
  let refusal = null;
  try {
    await api("POST", SURVEY_API + "/survey", {
      body: {
        student_person_id: pupil.personId,
        period_id: data.periodId,
        answers: [...wanted].map(([question, answer]) => ({ question_id: String(question), answer_id: answer })),
      },
    });
  } catch (e) {
    refusal = e;
  }
  const after = await readSurvey(pupil.personId, data.periodId);
  data.saved[pupil.id] = after;
  if ([...wanted].some(([question, answer]) => after.get(question) !== answer)) {
    throw new MeshError(refusal ? refusal.message : "в МЭШ стоит не то, что я отправила", 200);
  }
}

// ===== src/page/learning-actions/survey-editor.js =====
/**
 * Выбор анкеты одного ученика: набор из списка или «Свой вариант…», где видны все десять вопросов.
 * В МЭШ ничего не уходит, пока учитель не нажмёт кнопку над списком.
 *
 * state.surveyChoice = { группа и период: { ученик: { preset, own, was } } }: preset — номер набора (−1 — не отправлять),
 * own — ответы по вопросам номерами из LEARNING_ANSWERS, was — что стояло в МЭШ при выборе.
 * state.surveyEdit = { groupId, pupilId } — у кого раскрыты вопросы.
 */

const OWN_ANSWERS = "own"; // значение «Свой вариант…» в списке

/** Ответы, которые стоят в МЭШ, номерами из LEARNING_ANSWERS. −1 — вопрос пустой. */
const savedAnswers = (data, pupil) => data.questions.map(id => data.answers.indexOf(data.saved[pupil.id].get(id)));

/** Значение для списка: номер набора с такими же ответами или «свой вариант». */
function presetOfAnswers(answers) {
  const k = presets().findIndex(x => x.a.join() === answers.join());
  return k < 0 ? OWN_ANSWERS : k;
}

const isEditingSurvey = (l, pupil) =>
  !!state.surveyEdit && state.surveyEdit.groupId === l.groupId && state.surveyEdit.pupilId === pupil.id;

/** Что выбрал учитель. Анкету успели поменять в МЭШ — выбор больше не действует. */
function surveyChoiceOf(l, data, pupil) {
  const choice = ((state.surveyChoice || {})[periodKey(l)] || {})[pupil.id];
  return choice && choice.was === savedAnswers(data, pupil).join() ? choice : null;
}

function chooseSurvey(l, data, pupil, choice) {
  const all = (state.surveyChoice = state.surveyChoice || {});
  (all[periodKey(l)] = all[periodKey(l)] || {})[pupil.id] = { ...choice, was: savedAnswers(data, pupil).join() };
  state.finalsConfirm = null;
  render();
}

/** Список у ученика: наборы, «Свой вариант…», а у незаполненных ещё «Пропустить». */
function surveySelect(l, data, row) {
  const { pupil, value, status, action } = row;
  const list = selectBox(
    [
      ...presets().map((x, k) => [k, x.n]),
      [OWN_ANSWERS, "Свой вариант…", "Свои ответы"],
      ...(status === "full" ? [] : [[-1, row.average === null && !row.picked ? "Выбери ответы" : "Пропустить"]]),
    ],
    value,
    v => {
      if (v === OWN_ANSWERS) {
        state.surveyEdit = { groupId: l.groupId, pupilId: pupil.id };
        // начинаем с того, что стоит или предложено: чаще всего меняют один-два ответа
        return chooseSurvey(l, data, pupil, { own: [...(row.answers || savedAnswers(data, pupil))] });
      }
      state.surveyEdit = null;
      chooseSurvey(l, data, pupil, { preset: +v });
    },
    `Набор: ${pupil.name}`,
    action === "change"
      ? "Поменяю, когда нажмёшь «Сохранить в МЭШ»"
      : action
        ? "Предлагаю. В МЭШ ещё не сохранено"
        : status === "full"
          ? "Стоит в МЭШ"
          : "Не отправлю",
  );
  list.classList.add("fin");
  if (action) {
    list.classList.add("offer");
  } else if (status === "full") {
    list.classList.add("stands");
  }
  return list;
}

/** Десять вопросов под строкой ученика. */
function surveyEditor(l, data, row) {
  const answers = row.answers || savedAnswers(data, row.pupil);
  return el(
    "div",
    { className: "uded" },
    questionRows(answers, (k, answer) =>
      chooseSurvey(l, data, row.pupil, { own: answers.map((x, n) => (n === k ? answer : x)) }),
    ),
    el(
      "button",
      {
        disabled: state.busy,
        onclick: () => {
          state.surveyEdit = null;
          render();
        },
      },
      "Свернуть вопросы",
    ),
  );
}

// ===== src/page/learning-actions/class-survey.js =====
/**
 * «Учебные умения» сразу на класс: у каждого ученика свой набор ответов, отправка одной кнопкой.
 * Готовые анкеты сама не меняю, неполные дополняю, каждую после отправки читаем из МЭШ.
 */

/** Набор по среднему баллу: только предложение, учитель меняет его в списке. */
function suggestedPreset(average) {
  if (average === null) {
    return -1;
  }
  const graded = gradedPresets();
  const limits = presetLimits();
  const k = limits.findIndex(limit => reaches(average, limit));
  const fit = graded[Math.min(k < 0 ? limits.length : k, graded.length - 1)];
  return fit ? fit.index : -1;
}

/** Набор, больше всего похожий на уже стоящие ответы. */
function closestPreset(data, saved) {
  const same = presets().map(x => data.questions.filter((id, k) => saved.get(id) === data.answers[x.a[k]]).length);
  return same.indexOf(Math.max(...same));
}

/**
 * Ученики класса: [{ pupil, average, status, visits, value, answers, action, picked }].
 * visits — сколько раз был, если почти не ходил. value — что показать в списке. answers — какой станет анкета.
 * action: "add" — заполним или допишем пустое, "change" — поменяем готовую, null — не отправляем.
 */
function surveyRows(l, data) {
  const counts = (countsOf(l) || {}).by || {};
  return (rosters[l.groupId] || []).map(pupil => {
    const q = counts[pupil.id];
    const average = q && q.w ? q.sum / q.w : null;
    const status = surveyStatus(data, pupil);
    const visits = rareVisits(data.attendance, pupil);
    const row = { pupil, average, status, visits, value: -1, answers: null, action: null, picked: false };
    if (status === "unknown") {
      return row;
    }
    const saved = savedAnswers(data, pupil);
    const choice = surveyChoiceOf(l, data, pupil);
    row.picked = !!choice;
    if (choice && choice.own) {
      row.answers = choice.own;
      row.value = presetOfAnswers(choice.own);
    } else if (!choice && status === "full") {
      row.answers = saved;
      row.value = presetOfAnswers(saved);
    } else {
      const unsure = visits === null ? -1 : presets().findIndex(isUnsurePreset);
      const suggested =
        status === "part" ? closestPreset(data, data.saved[pupil.id]) : unsure >= 0 ? unsure : suggestedPreset(average);
      row.value = choice ? choice.preset : suggested;
      const preset = presets()[row.value];
      // в неполной анкете набор только дописывает пустое, готовую заменяет целиком
      row.answers = preset ? preset.a.map((x, k) => (status === "part" && saved[k] >= 0 ? saved[k] : x)) : null;
    }
    if (row.answers && !row.answers.includes(-1) && row.answers.join() !== saved.join()) {
      row.action = saved.some((x, k) => x >= 0 && x !== row.answers[k]) ? "change" : "add";
    }
    return row;
  });
}

/** Отправить анкеты. Первая ошибка останавливает отправку. */
async function sendClassSurvey(data, rows) {
  state.busy = true;
  state.message = state.surveyEdit = null;
  let sent = 0;
  let problem = null;
  for (const { pupil, answers } of rows) {
    state.progressText = `Сохраняю ${sent + 1} из ${rows.length}…`;
    render();
    try {
      await writeSurvey(data, pupil, new Map(data.questions.map((id, k) => [id, data.answers[answers[k]]])));
      sent++;
    } catch (e) {
      problem = `${pupil.name}: ${e.message}`;
      break;
    }
  }
  state.busy = false;
  state.progressText = state.finalsConfirm = null;
  state.message = problem
    ? { bad: 1, diag: 1, t: `Остановилась. ${problem}. Сохранено и проверено: ${sent} из ${rows.length}.` }
    : { t: `✓ Анкет в МЭШ сохранено: ${sent}` };
  render();
}

/** Кнопка отправки. Есть всегда, чтобы список не прыгал. Замену готовых анкет переспрашивает. */
function surveySendButton(l, data, rows) {
  const todo = rows.filter(x => x.action);
  const sure = state.finalsConfirm === l.groupId;
  const text = state.busy
    ? state.progressText || "Сохраняю…"
    : sure
      ? sureText(todo)
      : todo.length
        ? `Сохранить в МЭШ: ${todo.length}`
        : rows.every(x => x.status === "full")
          ? "Анкеты заполнены у всех"
          : "Выбери ответы";
  return el(
    "button",
    {
      className: "go" + (sure ? " sure" : ""),
      disabled: state.busy || !todo.length,
      onclick: () =>
        sure || todo.every(x => x.action === "add") ? sendClassSurvey(data, todo) : askToConfirm(l.groupId),
    },
    text,
  );
}

/** Кто почти не ходил и что с их анкетами. Заполненные только показываем: менять их решает учитель. */
function rareVisitsNote(data, rows) {
  const rare = rows.filter(x => x.visits !== null);
  const names = list => list.map(x => `${shortName(x.pupil.name)} (${x.visits} из ${data.attendance.held})`).join(", ");
  const filled = rare.filter(x => x.status === "full");
  const other = filled.filter(x => !savedAnswers(data, x.pupil).every(k => k === UNSURE));
  const empty = rare.filter(x => x.status !== "full");
  return [
    empty.length > 0 &&
      el(
        "div",
        { className: "msg" },
        `Почти не были на уроках: ${names(empty)}. Им предложено «Затрудняюсь ответить» при любом среднем.`,
      ),
    other.length > 0 &&
      el(
        "div",
        { className: "msg warn" },
        `Почти не были на уроках, а в анкете оценены: ${names(other)}. Если судить не по чему, выбери в списке у ученика другой набор. Сама ничего не меняю.`,
      ),
  ];
}

/** Список класса с наборами. */
function surveyList(l, data) {
  const rows = surveyRows(l, data);
  const partial = rows.filter(x => x.status === "part");
  const name = nameFormatter(
    rows.map(x => x.pupil.name),
    3,
  );
  const unread = rows.filter(x => x.status === "unknown");
  return [
    surveySendButton(l, data, rows),
    partial.length > 0 &&
      el(
        "div",
        { className: "msg warn" },
        `Заполнены не все вопросы: ${partial.length} уч. Допишу только пустые, остальные ответы не изменю.`,
      ),
    unread.length > 0 &&
      el(
        "div",
        { className: "msg warn" },
        `Не смогла прочитать анкеты: ${unread.map(x => shortName(x.pupil.name)).join(", ")}. Их не трогаю.`,
      ),
    rareVisitsNote(data, rows),
    !data.attendance &&
      el(
        "div",
        { className: "msg warn" },
        "Не смогла проверить посещаемость. Кто почти не ходил, тому поставь «Затрудняюсь ответить» сама.",
      ),
    pupilTable(
      [
        { wide: true },
        AVERAGE_COLUMN,
        data.attendance && data.attendance.held > 0 ? { text: "уроки", title: "На скольких уроках был ученик" } : "",
        "ответы",
      ],
      rows.map(row => {
        const { pupil, average, status, visits } = row;
        return {
          cells: [
            el("span", { title: pupil.name }, name(pupil.name)),
            el("i", {}, average === null ? "—" : formatAverage(average)),
            data.attendance &&
              data.attendance.held > 0 &&
              el(
                "i",
                {
                  className: "vis" + (visits !== null ? " soon" : ""),
                  title: `Был на ${visitsOf(data.attendance, pupil)} из ${data.attendance.held} уроков за период`,
                },
                `${visitsOf(data.attendance, pupil)}/${data.attendance.held}`,
              ),
            status === "unknown" ? el("b", { className: "cnt" }, "?") : surveySelect(l, data, row),
          ],
          after: isEditingSurvey(l, pupil) && status !== "unknown" && surveyEditor(l, data, row),
        };
      }),
    ),
  ];
}

/** «Умения» в карточке класса. */
function classSurveyCard(l) {
  const data = surveysOf(l);
  if (!data) {
    setTimeout(() => surveysOf(l) || loadSurveys(l), 0); // анкету поменяли в МЭШ, читаем заново
  }
  return el(
    "div",
    { className: "card udc" },
    isEditingPresets()
      ? presetEditor()
      : !data || data.loading
        ? el("div", { className: "s" }, "Читаю анкеты класса из МЭШ…")
        : data.error
          ? [
              el("div", { className: "msg bad" }, `Не открыла анкеты: ${data.error}`),
              el("button", { onclick: () => loadSurveys(l) }, "Попробовать ещё раз"),
            ]
          : [surveyList(l, data), presetEditorLink()],
  );
}

// ===== src/page/todo/hidden-deals.js =====
/**
 * «Завтра» и «Убрать»: дела, о которых пока не напоминаем. В МЭШ ничего не меняется.
 * Хранятся в настройках учителя: hiddenDeals = { ключ дела: последний день, когда его не показываем }.
 */

const isDealHidden = key => ((settings.get().hiddenDeals || {})[key] || "") >= today();

/** Не показывать дело по день until включительно; null — показать снова. */
function hideDeal(key, until) {
  const o = settings.get();
  const kept = Object.entries(o.hiddenDeals || {}).filter(([k, day]) => k !== key && day >= today());
  o.hiddenDeals = Object.fromEntries(until ? [...kept, [key, until]] : kept);
  settings.set(o);
}

/** Сколько дел сейчас убрано. */
const hiddenDealsCount = () => Object.keys(settings.get().hiddenDeals || {}).filter(isDealHidden).length;

function showHiddenDeals() {
  const o = settings.get();
  delete o.hiddenDeals;
  settings.set(o);
  render();
}

// ===== src/page/todo/quarter-deals.js =====
/**
 * Что не сделано к концу четверти: по строке на класс. Считается из списка «Итогов».
 *
 * МЭШ считает все классы не сразу, поэтому итог помним в этой вкладке браузера (state.quarterDeals)
 * и обновляем в фоне не чаще раза в полчаса.
 */

const DEALS_FRESH_MS = 30 * 60000;
const DEALS_RETRY_MS = 30000; // не все классы посчитаны: в середине подсчёта открывали другую четверть
const DEALS_START_MS = 8000; // сначала МЭШ отдаёт открытый урок, подсчёт классов подождёт

/** Срок года считаем от сегодняшнего дня; открыт другой день — показываем то, что посчитали раньше. */
const isTodayViewed = () => viewedDay() === today();

/** Дело класса или null, если всё в порядке. x — подсчёт из classStatus. */
function quarterDealOf(x) {
  const parts = [
    x.k &&
      x.k.miss.length > 0 &&
      `Нет ${finalMarkWords(x.l)[1].toLowerCase().replace(/ые$/, "ых")}: ${x.k.miss.length}`,
    x.low.length > 0 && `Не хватает отметок: ${x.low.length}`,
    // зафиксированный итог не поменять: напоминать о нём незачем
    x.k && x.k.diff.length > 0 && !isLockedClass(x.l) && `Не сходится со средним: ${x.k.diff.length}`,
  ].filter(Boolean);
  const p = currentPeriod(x.l);
  return parts.length
    ? { gid: x.l.groupId, group: x.l.group, subject: subjectTitle(x.l), parts, type: p.type, to: p.to }
    : null;
}

/** Дела всех классов. Класс, который ещё считается, показываем по прошлому подсчёту. */
function quarterDeals() {
  if (Array.isArray(state.myClasses) && state.myClasses.length && isTodayViewed()) {
    const before = state.quarterDeals || [];
    state.quarterDeals = [...state.myClasses].sort(compareClasses).flatMap(l => {
      const x = classStatus(l);
      if (x.pending || x.err) {
        return before.filter(d => d.gid === l.groupId);
      }
      return (periodEndsSoon(l) && quarterDealOf(x)) || [];
    });
  }
  return (state.quarterDeals || []).filter(d => d.to >= today());
}

/** Классы ещё считаются, и неизвестно, всё ли сделано. */
const areQuarterDealsPending = () => state.myClassesLoading || (!state.quarterDealsAt && isTodayViewed());

const hasUncounted = () => Array.isArray(state.myClasses) && state.myClasses.some(l => !l.err && !countsOf(l));

/** Обновить подсчёт. Открыта вкладка «Дела» — сразу, иначе в фоне и только ближе к концу четверти. */
function ensureQuarterDeals() {
  const opened = state.tab === "late";
  if (
    !isPanelWanted() ||
    !isLoggedIn() ||
    sessionEnded ||
    state.loading ||
    state.myClassesLoading ||
    !isTodayViewed() ||
    Date.now() - (state.quarterDealsAt || 0) < (hasUncounted() ? DEALS_RETRY_MS : DEALS_FRESH_MS) ||
    (Array.isArray(state.myClasses) && state.quarterDealsAt && !state.myClasses.some(periodEndsSoon)) ||
    (!opened && (Date.now() - startedAt < DEALS_START_MS || !state.lessons.some(periodEndsSoon)))
  ) {
    return;
  }
  state.quarterDealsAt = Date.now(); // и при сбое не чаще раза в полчаса
  loadMyClasses(true, !opened).then(render);
}

// ===== src/page/todo/deals.js =====
/**
 * Дела: всё, что ждёт учителя. Дело уходит само, когда оно сделано и это видно в МЭШ.
 *
 * Дело: { key, cls, title, note, action, run, hides } — hides: что можно в выезжающих кнопках, [[подпись, до какого дня]].
 */

/** «9-М» из названия группы. */
const classLabel = group => (core.classOf(group) || group).toUpperCase();

/** Открыть урок сегодняшнего дня с раскрытым ДЗ. */
async function openTodayHomework({ id, group }) {
  state.tab = "les";
  await (state.day === today() && lessonById(id) ? selectLesson(id) : openDay(today(), id, false, group));
  const l = lessonById(id);
  if (l) {
    openHomework(l, homeworkStatus(l));
    openJournal(l);
  }
}

/** Открыть класс на «Итогах». */
function openQuarterDeal(gid) {
  setTab("per");
  if (quarterClasses().some(l => l.groupId === gid)) {
    return openQuarterClass(gid);
  }
  state.quarterGroupId = gid;
  state.quarterShowAll = false;
  render();
}

// Незаданные ДЗ помним, пока открыт другой день: homeworkDue считает только открытый
let lastHomeworkDeals = null;

/** ДЗ за сегодня: { deals, pending, unknown }. unknown — сегодняшний день в этой вкладке ещё не открывали. */
function homeworkDeals() {
  if (state.day === today() && !state.loading) {
    const due = homeworkDue();
    lastHomeworkDeals = {
      day: today(),
      deals: due.map(({ l, text }) => ({
        key: "hw|" + l.groupId + "|" + today(),
        cls: classLabel(l.group),
        title: "ДЗ не задано",
        note: text ? "есть заготовка" : `${core.nth(state.lessons, l)} урок, ${subjectTitle(l)}`,
        action: "Задать",
        run: () => openTodayHomework(l),
        hides: [["Убрать", today()]],
      })),
      pending: homeworkDue(true).length > due.length,
    };
  }
  const known = lastHomeworkDeals && lastHomeworkDeals.day === today() ? lastHomeworkDeals : null;
  return known || { deals: [], pending: false, unknown: true };
}

/** Дела четверти строками списка. */
const quarterRows = () =>
  quarterDeals().map(d => ({
    key: `per|${d.gid}|${d.to}`,
    cls: classLabel(d.group),
    title: d.parts[0],
    note: d.parts.slice(1).join(" · ") || d.subject,
    action: "Открыть",
    run: () => openQuarterDeal(d.gid),
    hides: [
      ["Завтра", today()],
      ["Убрать", d.to],
    ],
    type: d.type,
    to: d.to,
  }));

/** Отложенные отметки, по делу на класс. */
function postponedDeals() {
  const by = new Map();
  postponed().forEach(x => by.set(x.gid, [...(by.get(x.gid) || []), x]));
  return [...by].map(([gid, marks]) => ({
    key: "later|" + gid,
    cls: classLabel(marks[0].group),
    title: `Отметок: ${marks.length}`,
    note: "в МЭШ их ещё нет",
    gid,
    marks,
    hides: [["Завтра", today()]],
  }));
}

/** Все дела сейчас: { homework, works, points, quarter, later, farPoints, count, pending, unknown }. */
function collectDeals() {
  const shown = list => list.filter(d => !isDealHidden(d.key));
  const homework = homeworkDeals();
  const points = allPoints();
  const all = {
    homework: shown(homework.deals),
    works: shown(checkDeals()),
    points: points.filter(isPointDueSoon),
    farPoints: points.filter(p => !isPointDueSoon(p)),
    quarter: shown(quarterRows()),
    later: shown(postponedDeals()),
    pending: homework.pending || areQuarterDealsPending(),
    unknown: !!homework.unknown || (!state.quarterDealsAt && !isTodayViewed()),
  };
  return {
    ...all,
    count: all.homework.length + all.works.length + all.points.length + all.quarter.length + all.later.length,
  };
}

// ===== src/page/todo/todo-tab.js =====
/**
 * Вкладка «Дела»: строки дел по разделам. Под мышью в строке появляются «Завтра» и «Убрать».
 */

/** Строка дела. details — что показать под ней, если раскрыто. */
function dealRow(d, details) {
  const open = state.dealOpen === d.key;
  const hide = (label, until) => {
    state.dealOpen = null;
    hideDeal(d.key, until);
    state.message = {
      t: label === "Завтра" ? `${d.cls}: напомню завтра` : `${d.cls}: больше не напоминаю`,
      back: () => {
        hideDeal(d.key, null);
        state.message = null;
        render();
      },
    };
    render();
  };
  return el(
    "div",
    { className: "deal" + (open ? " open" : "") },
    el(
      "div",
      {
        className: "dealt",
        title: d.title,
        onclick: () => {
          state.dealOpen = open ? null : d.key; // на планшете наведения нет, там открывает нажатие
          render();
        },
      },
      el("b", {}, d.cls),
      el(
        "span",
        {},
        d.title,
        el("small", {}, d.note),
        el(
          "div",
          { className: "slide" },
          d.hides.map(([label, until]) =>
            el(
              "button",
              { className: "link", "aria-label": `${label}: ${d.cls}`, onclick: () => hide(label, until) },
              label,
            ),
          ),
        ),
      ),
    ),
    el("button", { "aria-label": `${d.action}: ${d.cls}, ${d.title}`, disabled: state.busy, onclick: d.run }, d.action),
    details,
  );
}

const dayWord = n =>
  n % 10 === 1 && n % 100 !== 11
    ? "день"
    : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100)
      ? "дня"
      : "дней";

/** «Конец четверти, осталось 3 дня». */
function quarterHeading(rows) {
  const names = { q: "четверти", h: "полугодия", t: "триместра", m: "месяца" };
  const days = Math.round((new Date(rows.map(r => r.to).sort()[0]) - new Date(today())) / 86400000);
  const left = days === 0 ? "последний день" : `осталось ${days} ${dayWord(days)}`;
  return `Конец ${[...new Set(rows.map(r => names[r.type] || "периода"))].join(" и ")}, ${left}`;
}

/** Вкладка целиком. */
function todoTab() {
  const all = collectDeals();
  const part = (title, ...rows) => rows.flat().length > 0 && [el("b", { className: "h2" }, title), rows];
  const oneGroup = new Set(postponed().map(x => x.gid)).size === 1;
  const later = all.later.map(d => {
    const open = state.laterOpen === null ? oneGroup : state.laterOpen === d.gid;
    return dealRow(
      {
        ...d,
        action: open ? "Скрыть" : "Показать",
        run: () => {
          state.laterOpen = open ? "" : d.gid;
          render();
        },
      },
      open && el("div", { className: "under" }, postponedGroup(d.gid, d.marks)),
    );
  });
  const hidden = hiddenDealsCount();
  const far = all.farPoints.length;
  return el(
    "div",
    { className: "set" },
    part(
      "Сегодня",
      all.homework.map(d => dealRow(d)),
    ),
    part(
      "Проверить работы",
      all.works.map(d => dealRow(d)),
    ),
    part("Срок точек сегодня и завтра", all.points.map(pointRow)),
    part(
      all.quarter.length > 0 && quarterHeading(all.quarter),
      all.quarter.map(d => dealRow(d)),
    ),
    part("Отложенные отметки", later),
    !all.count && !all.pending && !all.unknown && allDoneScene(hidden),
    !all.count && all.unknown && el("div", {}, "Больше ничего не ждёт."),
    all.pending && el("div", { className: "s" }, "Проверяю, всё ли сделано…"),
    all.unknown &&
      el(
        "div",
        { className: "row lh" },
        el(
          "span",
          { className: "s", style: "flex:1;white-space:normal" },
          "Открыт другой день. ДЗ и четвертные проверю по сегодняшнему.",
        ),
        el("button", { disabled: state.loading, onclick: () => openDay(today()) }, "Открыть сегодня"),
      ),
    far > 0 &&
      el(
        "button",
        {
          className: "link",
          "aria-expanded": String(!!state.farPointsOpen),
          onclick: () => {
            state.farPointsOpen = !state.farPointsOpen;
            render();
          },
        },
        `${state.farPointsOpen ? "▴" : "▾"} Ещё не срочно: точек ${far}`,
      ),
    state.farPointsOpen && all.farPoints.map(pointRow),
    hidden > 0 && el("button", { className: "link", onclick: showHiddenDeals }, `Показать убранные: ${hidden}`),
  );
}

/** Делать нечего. */
const allDoneScene = hidden =>
  el(
    "div",
    { className: "scene" },
    mascotInHammock(),
    el("b", {}, hidden ? "На сегодня всё" : "Всё сделано"),
    el("div", { className: "s" }, "Можно отдохнуть"),
  );

// ===== src/page/help/topics.js =====
/**
 * Тексты инструкции «Как пользоваться». Отсюда же scripts/build-guide.mjs собирает страницу с картинками:
 * какая строка к какому месту на картинке относится, записано в site/guide/scenes.json.
 *
 * **жирным** — названия кнопок и вкладок. {five}, {four} — границы пятёрки и четвёрки, {rare} — «почти не был», {report} — что сделать с отчётом об ошибке, {update} — как приходит новая версия.
 * keys — слова, по которым тему найдёт поиск, если их нет в тексте.
 */
const HELP_TOPICS = [
  {
    id: "marks",
    title: "Отметки и Н",
    keys: "комментарий заметка пояснение оценка оценки поставить исправить удалить убрать двойка пятерка отсутствие пропуск уважительная столбец вид работы",
    lines: [
      "Нажми цифру в строке ученика, и отметка сразу уйдёт в МЭШ. Нажми её ещё раз, и она уберётся.",
      "**Н** ставится и снимается так же. Н контуром — по уважительной причине. Перед тем как её убрать, я переспрошу: вернуть можно будет только обычную.",
      "Если отметки на уроке уже есть, открывается их вид работы. Если нет, сначала выбери в строке **За что?**. Можно и наоборот: нажать отметку, потом вид, и она встанет. Для Н выбирать не нужно. Плюс рядом со столбцами добавит другой. Столбцы подписаны коротко, как в МЭШ: ЦДЗ, ВП. Наведи мышку, и увидишь полное название.",
      "Две одинаковые за одну работу: держи стоящую отметку, пока кнопка не зальётся.",
      "Одинаковая всему классу: цифра или Н над списком, в строке **всем**. Сначала покажу список, поставлю после подтверждения.",
      "Нижняя строка говорит, что получилось. Там же **Отменить** для последнего действия.",
      "Таблица МЭШ показывает новые отметки сама, через пару секунд после последнего нажатия, и может коротко мигнуть. Не показала: нажми **↻** внизу.",
      "Поставила или убрала что-то прямо в МЭШ: я увижу это сама через пару секунд. Поправила с телефона — когда вернёшься на вкладку.",
      "Пунктир — ещё не окончательно: точка, отложенная, предложенный итог. Всё остальное уже стоит в МЭШ.",
      "Комментарий к отметке: нажми на фамилию, напиши и нажми **Сохранить**. Отметки ещё нет — напиши и ставь её, уйдут вместе. Оранжевая точка на отметке значит, что комментарий есть: наведи мышку и прочтёшь.",
      "Рядом с именем: сколько отметок уже есть и сколько нужно. Серая цифра — отметка в другом столбце.",
    ],
  },
  {
    id: "days",
    title: "Уроки дня",
    keys: "день дата календарь вчера задним числом замена класс другой урок итоги забыла пустой оранжевый внеурочка кружок вн группа",
    lines: [
      "**Уроки** — список дня: сколько отметок и Н стоит, задано ли ДЗ. Нажми на урок, и он откроется.",
      "Вернуться к списку: нажми на класс вверху или ещё раз на **Уроки**.",
      "Другой день: ближайшие стоят над списком, дальше — стрелки или календарь справа. **Сегодня** есть внизу календаря.",
      "Точки в календаре: синяя — твои уроки, серая — ты заменяла, пустая — заменяли тебя.",
      "В прошедшем дне под уроком то ДЗ, которое задали именно на нём.",
      "Внутри урока справа от класса — его день. Стрелки ведут на соседние уроки этого класса, а нажмёшь на дату, и откроется календарь, где отмечены все его дни.",
      "Внеурочка с меткой **вн** стоит в том же списке по времени. Нажми на неё, чтобы отметить Н, дни листают стрелки у даты. ДЗ под домиком, там же кнопка **Не задано**, а у заданного — **Убрать**. Напоминать о ней не буду.",
      "Метки **дист** и **электр** те же, что в расписании МЭШ: дистанционный урок и электронное обучение.",
      "Замены — отдельным списком под своими уроками. Ещё ниже **Вели за меня**: твои уроки, где заменяли тебя, кто вёл и какое ДЗ задал. Напоминать о них не буду.",
      "Оранжевый урок прошёл, а журнал пустой: ни отметок, ни Н.",
      "Идёт урок — сразу открывается он. Что показывать на перемене, выбери в «Настройки» → «Уроки».",
      "Откроешь в МЭШ журнал, домашнее задание или другую страницу одного класса, и я перейду следом. И наоборот: выберешь класс здесь, и в МЭШ откроется его ДЗ, если там было открыто ДЗ, иначе журнал.",
    ],
  },
  {
    id: "todo",
    title: "Дела",
    keys: "напоминание забыла не сделано ждут завтра убрать скрыть задачи",
    lines: [
      "Вкладка **Дела** собирает всё, что ещё не сделано: ДЗ за сегодня, ЦДЗ без отметок, присланные работы, которые ещё не смотрели, точки со сроком сегодня и завтра, отложенные отметки.",
      "За две недели до конца четверти там появятся классы, где нет четвертных, не хватает отметок или отметка не сходится со средним.",
      "Кнопка справа ведёт туда, где это делается. Когда всё сделано, строка исчезнет сама.",
      "Наведи мышку на строку, и в ней появятся **Завтра** и **Убрать**. На планшете нажми на строку. В МЭШ от этого ничего не меняется. Вернуть можно кнопкой **Показать убранные** внизу.",
      "Число на вкладке — сколько дел сейчас. Кружок покраснел: у точки сегодня или завтра срок.",
    ],
  },
  {
    id: "points",
    title: "Точка и «Отложить»",
    keys: "долг срок пересдача ждут предполагаемая потом сдал",
    lines: [
      "**Точка** — предполагаемая отметка со сроком. Включи, проверь дату справа от вида работы и нажми цифру у ученика.",
      "Сдал: нажми на точку у его имени и выбери настоящую отметку. Не сдал: в день срока МЭШ сам поставит предполагаемую.",
      "До срока точка не идёт ни в минимум, ни в средний балл.",
      "**Отложить** — отметка останется только здесь, в этом браузере. В МЭШ она уйдёт, когда нажмёшь **Поставить** справа от вида работы. Если у класса в этот день два урока, можно выбрать, на какой.",
      "Точки и отложенные отметки всех классов собраны на вкладке **Дела**.",
    ],
  },
  {
    id: "homework",
    title: "Домашнее задание",
    keys: "дз файл прикрепить готовое параллель задать последний урок без дз забыла автоматически",
    lines: [
      "В уроке нажми домик с плюсом, на нём написано, на какой день: «на 15 дек». Напиши задание, приложи файл, если нужно, и нажми **Задать**.",
      "Зелёный домик — ДЗ на этот день уже задано или отмечено «без ДЗ». Нажми, чтобы посмотреть или убрать.",
      "Поправить заданное: открой ДЗ и нажми **Изменить**. Можно поменять текст, убрать или добавить файл. Если работы уже прислали или это ЦДЗ, менять нужно в самом МЭШ. Когда МЭШ закрывает правку, кнопки **Изменить** и **Убрать** исчезают, и я об этом пишу.",
      "Вернуться к отметкам: кнопка **Отметки** рядом или Esc. Написанное не пропадёт.",
      "Ничего не задаёшь: **Без ДЗ**. Передумаешь, задай как обычно, отметка снимется.",
      "Текст сохраняется, пока ты его пишешь, поэтому заготовить задание можно заранее.",
      "У класса два урока в день — ДЗ у них общее, видно у обоих.",
      "**Взять готовое из параллели**: всё, что уже задавала другим классам этой параллели, с текстом и файлами. Оно ляжет в поле, и до отправки его можно поправить: убрать номер, добавить слово.",
      "**Ещё классам**: отметь их, и то же ДЗ уйдёт каждому к его ближайшему уроку.",
      "**Последний урок** в списке дня: дальше в расписании МЭШ у класса уроков нет, задавать не к чему. Поэтому и домик с плюсом в уроке бледный. Появится следующий урок, и он заработает.",
      "В «Настройках» можно включить, чтобы забытое ДЗ уходило само в выбранное время.",
    ],
  },
  {
    id: "check",
    title: "Проверка ДЗ и ЦДЗ",
    keys: "цифровое домашнее задание баллы проценты тест попытка нв см не выполнено просмотрено комментарий автоматически досдал фото работы прислали скачать архив скрепка подряд",
    lines: [
      "**Проверить** — всё, что было задано к этому уроку. Там баллы ЦДЗ, фото, файлы и ответы. Число — сколько ребят ждут тебя. В списке дня о том же говорит скрепка или метка ЦДЗ. Проверенное остаётся здесь же, зелёным.",
      "Столбец вверху — куда уйдёт отметка: **ЦДЗ** за тест, **ДЗ** за присланные работы. Плюс рядом меняет столбец для работ, я его запомню.",
      "Пунктир — отметка ещё не в МЭШ. Зелёная — уже стоит. Нажми на отметку, чтобы выбрать другую. Уходят они все сразу кнопкой **Поставить**.",
      "**Проверить работы подряд** внизу: фото открывается крупно слева, поставила отметку, и сразу следующая работа. Работы закончились — кнопка **Поставить** тут же. Всё это можно и без мышки, смотри тему «Клавиши». Боком — **Повернуть**, мелко — нажми на само фото.",
      "За работу уходят две записи: отметка в ДЗ и См, «просмотрено», в ЦДЗ. Так и в МЭШ видно, что фото проверено. Если в ЦДЗ уже что-то стоит или там будет отметка за тест, См не добавляю.",
      "Прислали фото к самому ЦДЗ, а ты его ещё не открывала: сама отметку не предложу, даже если тест сделан.",
      "Нажми на фамилию: под ней файлы и комментарий. Он уйдёт вместе с отметкой.",
      "Три точки: **Только не сдавшие** оставит в списке тех, кто ничего не прислал, и «Поставить» уйдёт только им. **Скачать все работы** одним архивом, файлы названы по фамилиям. В столбце ЦДЗ там же «См и НВ» вместо отметок: сделал — просмотрено, не сделал — не выполнено.",
      "Ответить на работу без отметки: под фото поле **Ответ на работу**, напиши «переделай № 3» и нажми **Ответить**. МЭШ позволяет это, только если ученик написал к работе текст.",
      "«Без теста»: работу прислал, а тест не проходил. ×2 рядом с баллами: проходил тест дважды. Наведи мышку, и увидишь все попытки. Какую считать, выбери в настройках.",
      "Стоит НВ, а ученик потом сделал: он появится в «Делах» с пометкой «досдал». Заменить решаешь ты, кнопка **Заменить НВ** подготовит отметки.",
      "«Настройки» → **ЦДЗ**: проценты на 5, 4 и 3, что ставить вместо 2 и тем, кто не сделал, и когда ставить автоматически. Автоматически ставлю, только пока открыта вкладка МЭШ, и только за задания к урокам после включения.",
    ],
  },
  {
    id: "photos",
    title: "Фото работ с урока",
    keys: "реестр фотографии самостоятельная тест диктант пометки рисовать галочка ручка ластик надпись прикрепить фотоаппарат",
    lines: [
      "Нужно для видов работ с 📷: там МЭШ ждёт фото. В первый раз открой в МЭШ «Реестр фото работ» и любую работу в нём, я запомню, где лежат фото.",
      "Выбери вид работы с 📷, и у каждой фамилии появится фотоаппарат. Зелёный — проверено, синий — ждёт тебя, оранжевый — фото нет.",
      "Нажми на оранжевый и выбери фото на компьютере: JPG или PNG, до 10 на ученика. Пока фото нет, 5 4 3 2 серые. Н ставится всегда.",
      "**Проверить работы подряд** внизу открывает работу крупно. Выбери над фото галочку, крестик или фразу и щёлкай по заданиям. Есть ручка, своя надпись, ластик и отмена.",
      "Нажала отметку — открылась следующая работа. Клавиши те же, что на проверке ДЗ.",
      "В конце **Поставить**: фото с пометками уйдут в реестр, отметки в журнал. До этого в МЭШ ничего не меняется, а незаконченное сохранится.",
      "Отметка из списка уходит сразу. **Добавить фото** под отметками — ещё лист той же работы.",
      "Если урок уже закрыт в МЭШ, фото можно только смотреть. Вернуть оригинал или удалить фото можно в самом реестре.",
    ],
  },
  {
    id: "quarter",
    title: "Итоги: минимум и средний",
    keys: "четверть полугодие средний балл минимум округление порог каникулы триместр настройки не хватает закрыто",
    lines: [
      "**Итоги** — вкладка про четверть, полугодие или триместр. В ней список классов: сначала те, где есть что доделать. Нажми на класс, и он откроется. Назад: класс вверху или ещё раз **Итоги**.",
      "В классе видно, сколько у каждого отметок и средний балл. Кому не хватает, покраснеет за две недели до конца.",
      "Глазик у фамилии, как в МЭШ: в счёте есть отметки, которые ученик получил в другой группе до перевода. Нажми и увидишь какие.",
      "Открыт день прошлой четверти — и цифры будут за неё, об этом скажет полоска сверху. **К сегодняшней** вернёт обратно.",
      "Минимум впиши прямо в карточке класса. Все классы за год разом: «Настройки» → «Итоги» → «Минимумы отметок». Число одно и то же, где ни поменяй.",
      "Минимумы из таблицы: кнопка **Вставить списком**. Изменятся только классы, которые в нём есть.",
      "Кому минимум не нужен, нажми на его счёт в списке: **Не считать**. Если итог не цифра (аз, зачёт, без отметки), минимум и так не нужен.",
      "Граница округления: 5 с {five}, 4 с {four}. Она в «Настройки» → «Итоги». Можно вписать свою, например 4,63.",
      "Даты четвертей и каникул беру из МЭШ. Если у вас не так, нажми на карандаш рядом с датами: откроются даты этого класса.",
      "Четвертные стоят у всех и анкеты заполнены: останется зелёная строка «всё закрыто». Нажми на неё, если нужно поправить.",
      "Триместры, четверти и их даты беру из МЭШ. Взяла не те: «Настройки» → «Итоги» → **Даты и каникулы**. Так у всей школы — оставь **Для всех классов**, выбери **Триместры** и сохрани.",
    ],
  },
  {
    id: "finals",
    title: "Четвертные и полугодовые",
    keys: "итоговая четвертная полугодовая проставить двойка аз нпа зачет незачет исправить убрать академическая задолженность",
    lines: [
      "За три недели до конца над списком появляются **Четвертные** (или **Полугодовые**) и **Умения**. Они меняют столбцы, ученики остаются на месте. Нужно раньше: строка **Четвертные и умения** под списком.",
      "Пунктир — предлагаю по среднему, в МЭШ ещё нет. Зелёный — уже стоит. Жёлтый — стоит, но не сходится со средним.",
      "Нажми на итог, и откроются плитки: отметки, аз, нпа, без отметки. В классе на зачёт только зч и нзч. Наведи мышку, и увидишь полное название.",
      "**не выставлен** — пока ничего, решишь потом. Если итог уже стоял, после отправки он уйдёт из журнала.",
      "Прочерк: отметок мало, их нет или стоит точка. Предлагать не буду, реши сама. Нпа и незачёт тоже только за тобой.",
      "Средний ниже тройки: предложу аз и назову ученика над списком. Если в школе ставят 2, поменяй: «Настройки» → «Итоги» → **ставить 2**. Тогда 2 появится и в плитках.",
      "Замочек на «Четвертных»: МЭШ закрыл их от правок. Спроси у завуча. Если он снова открыл, нажми **Уже открыли**.",
      "Отправляет одна кнопка над списком, со второго нажатия. Первую запись проверю в журнале и только потом отправлю остальные.",
      "Ставите за четверть зачёт: «Настройки» → «Итоги» → **Предметы на зачёт**, отметь классы галочкой.",
    ],
  },
  {
    id: "survey",
    title: "Учебные умения",
    keys: "анкета действия уу затрудняюсь набор посещаемость",
    lines: [
      "«Итоги» → класс → **Умения**. Каждому ученику пунктиром предложен набор ответов. Поменяй в списке, у кого не так, и нажми **Сохранить в МЭШ**.",
      "Нет отметок, значит, нет среднего, и предложить нечего: выбери ответы сама. Пока не выбраны, эта анкета в МЭШ не уйдёт.",
      "Столбец «ср.» — средний балл, «уроки» — на скольких уроках был ученик: 6/8.",
      "Кто был не больше {rare} раз и пропустил больше половины, тому предлагаю «Затрудняюсь ответить».",
      "Все десять вопросов: в списке ученика последним **Свой вариант…**. Там уже стоят его ответы, поменяй нужные.",
      "Зелёный — анкета заполнена. Сама её не меняю. Выбери другой набор или свой вариант, и кнопка сначала переспросит.",
      "Если открыта форма в самом МЭШ, набор заполнит её целиком, а сохранишь ты.",
      "Свои наборы: под списком **Изменить наборы ответов**.",
    ],
  },
  {
    id: "command",
    title: "Голосом и текстом",
    keys: "команда микрофон сказать написать диктовать",
    lines: [
      "Облачко вверху открывает строку. Можно писать или нажать микрофон рядом с ней и говорить.",
      "«Иванову 5, Петров нет» · «всем 4 кроме Сидорова» · «Казакова убрать Н».",
      "«Иванову за дз 5, за устный 4» · «Иванову точка 2».",
      "«дз 7-А: §12, №3» · «без дз 7-А».",
      "Сначала покажу, как поняла. Если неясно, за что отметка, спрошу. В МЭШ уйдёт только после кнопки.",
    ],
  },
  {
    id: "keys",
    title: "Клавиши",
    keys: "клавиатура кнопки нампад num lock цифровой блок без мышки горячие быстро enter esc alt стрелки",
    lines: [
      "**Alt + M** открывает и закрывает панель.",
      "**Esc** возвращает из «Проверить» и «Задать ДЗ» к отметкам. Написанное не пропадёт.",
      "Проверяешь работы подряд: **5 4 3 2** — отметка, **0** или **Н** — НВ, **точка** или **С** — См. Сразу откроется следующая работа.",
      "Там же стрелки **влево** и **вправо** листают фото, а после последнего открывают следующего ученика. **Esc** закрывает фото.",
      "Работы закончились: **Enter** — «Поставить». До него отметки в МЭШ не уходят.",
      "Цифры справа на клавиатуре тоже работают, если включён **Num Lock**. Пока курсор в комментарии, цифры пишутся как текст: щёлкни мимо поля.",
      "Строка команд: **Enter** покажет, что поставлю, второй **Enter** отправит. **Shift + Enter** — новая строка, **Esc** — очистить.",
      "Комментарий к стоящей отметке: **Enter** сохраняет, **Esc** закрывает.",
      "Списки и календарь: стрелки, **Enter** — выбрать, **Esc** — закрыть. В списке можно набрать начало слова.",
    ],
  },
  {
    id: "panel",
    title: "Панель и настройки",
    keys: "иконка шестеренка значок ширина размер мелко масштаб закрыть свернуть меню alt",
    lines: [
      "Вверху: облачко — команда, шестерёнка — настройки, вопрос — эта инструкция. Наведи на иконку, и появится подпись.",
      "**Alt + M** открывает и закрывает панель. Свёрнутую кнопку можно передвинуть вверх или вниз.",
      "Потяни левый край, чтобы сделать панель шире или уже. Двойной щелчок по краю вернёт обычную ширину.",
      "{zoom}",
    ],
  },
  {
    id: "update",
    title: "Обновление",
    keys: "версия новая скачать установить переустановить tampermonkey",
    lines: [
      "{update}",
      "Нужна сразу: открой страницу установки, нажми «Установить Журнальчик» ещё раз, подтверди и обнови МЭШ (F5). Страница открывается ссылкой **Обновить**.",
      "Какая версия стоит, написано внизу «Настроек».",
      "Настройки, заготовки ДЗ и отложенные отметки при обновлении остаются.",
    ],
  },
  {
    id: "trouble",
    title: "Если что-то не так",
    keys: "ошибка не работает не загружается войти диагностика зависло",
    lines: [
      "Не загрузилось: обнови страницу (F5) или нажми «Настройки» → «Что-то не так?» → **Загрузить уроки заново**.",
      "«МЭШ просит войти заново»: обнови страницу и войди. Отложенные отметки и заготовки ДЗ не пропадут.",
      "После каждой записи я перечитываю журнал. Если написано, что не сохранилось, сначала посмотри в МЭШ и только потом повторяй.",
      "Не помогло: не обновляя страницу, открой «Настройки» → «Что-то не так?», {report}. Имён учеников и входа в нём нет.",
    ],
  },
];

// ===== src/page/help/tips.js =====
/**
 * Подсказки, которые показываем один раз, в нижней строке: нажала «Понятно» или сделала сама — больше не появится.
 * Что показано, помним в настройках учителя (tips). Полное объяснение — в инструкции.
 */

const TIPS = {
  hold: "Ещё такую же: держи кнопку",
  point: "Сдал: нажми на точку у имени",
  postpone: "Поставить потом: «Дела»",
  survey: "Все вопросы — в списке, «Свой вариант…»",
  command: "Облачко вверху: скажи или напиши «Иванову 5»",
  skip: "Минимум не нужен? Нажми на счёт",
};

/** Больше не показывать подсказку. */
function markTipSeen(key) {
  const o = settings.get();
  if (!(o.tips || {})[key]) {
    o.tips = { ...o.tips, [key]: 1 };
    settings.set(o);
  }
}

/** Какая подсказка подходит к тому, что на экране, и ещё не показана; иначе null. L — открытый урок на «Уроке». */
function currentTip(L) {
  if (!isLoggedIn() || state.plan || state.helpTopic) {
    return null;
  }
  const seen = settings.get().tips || {};
  let key = null;
  if (L) {
    key = state.pointMode
      ? "point"
      : state.postponeMode
        ? "postpone"
        : hasStandingMark(L) && !seen.hold
          ? "hold"
          : null;
    // строку команд ни разу не открывали: по одной иконке не видно, что в ней можно и писать
    key = key || (settings.get().cmd === undefined ? "command" : null);
  } else if (state.tab === "per" && !state.quarterShowAll) {
    const l = quarterClass();
    const status = l && classStatus(l);
    if (l && state.surveyOpen === l.groupId) {
      const data = surveysOf(l);
      const read = data && !data.loading && !data.error && !isEditingPresets();
      key = read && surveyRows(l, data).some(x => x.status === "full") ? "survey" : null;
    } else {
      key = status && status.low.length ? "skip" : null;
    }
  }
  return key && !seen[key] ? key : null;
}

/** В выбранном столбце стоит хотя бы одна отметка. */
function hasStandingMark(L) {
  const q = state.lessonSetup && state.lessonSetup.lid === L.id ? state.lessonSetup : null;
  const marks = Object.values(state.marks[L.id] || {}).flat();
  return !!q && !isFutureDay() && marks.some(m => m.form === q.form && !m.until && /^[2-5]$/.test(m.v));
}

/** Показать все подсказки заново. */
function resetTips() {
  const o = settings.get();
  delete o.tips;
  settings.set(o);
  state.message = { t: "Подсказки снова появятся, каждая по одному разу." };
  render();
}

// ===== src/page/help/help-screen.js =====
/**
 * «Как пользоваться»: темы, поиск. Открывается знаком «?» в шапке сразу на теме того, что сейчас на экране.
 */

/** Тема к тому, что открыто сейчас. */
function currentHelpTopic() {
  const L = lessonById(state.selectedLessonId);
  if (learningForm || (state.tab === "per" && state.surveyOpen)) {
    return "survey";
  }
  if (state.tab === "les") {
    if (state.pointMode || state.postponeMode) {
      return "points";
    }
    return state.commandOpen
      ? "command"
      : L && isHomeworkOpen(L)
        ? "homework"
        : L && isCheckOpen(L) && checkParts(L)
          ? "check"
          : L && registryPart(L) && (registryPart(L).isStrict || state.viewer)
            ? "photos"
            : "marks";
  }
  if (state.tab === "set") {
    const topics = { lessons: "marks", quarter: "quarter", homework: "homework", digital: "check", trouble: "trouble" };
    return topics[state.settingsPage || state.calendarDraft ? "quarter" : state.settingsOpen] || "panel";
  }
  if (state.tab === "per" && ui.view.querySelector(".ends")) {
    return "finals"; // карточки «Четвертные» и «Умения» на экране
  }
  return { day: "days", per: "quarter", late: "todo" }[state.tab] || "marks";
}

/** Открыть инструкцию; "all" — список тем. Нажали ещё раз — закрыть. */
function toggleHelp(topic) {
  state.helpTopic = state.helpTopic ? null : topic || currentHelpTopic();
  state.helpQuery = "";
  render();
  const open = state.helpTopic && ui.view.querySelector(".sec.open");
  const screen = ui.view.parentElement;
  screen.scrollTop = 0;
  // листаем, только если начала темы не видно: иначе уедут поиск и ссылка на страницу с картинками
  if (open && open.getBoundingClientRect().top > screen.getBoundingClientRect().bottom - 160) {
    open.scrollIntoView({ block: "start" });
  }
}

/** Ссылка на страницу с картинками; topic — сразу на этот раздел. */
const guideLink = (text, topic, className) =>
  el("a", { className, href: GUIDE_PAGE + (topic ? "#" + topic : ""), target: "_blank", rel: "noopener" }, text);

/** Строка темы: подставить числа и выделить **жирное**. */
function helpLine(text) {
  const values = {
    five: formatAverage(4 + roundingThreshold()),
    four: formatAverage(3 + roundingThreshold()),
    rare: RARE_VISITS,
    report: REPORT.send,
    update: CAN_ZOOM
      ? "Новая версия появляется, когда в папке расширения заменили файлы: нажми «Обновить» у расширения и F5 в МЭШ."
      : "Новая версия приходит сама, обычно в течение суток, и появляется после F5 в МЭШ.",
    zoom: CAN_ZOOM
      ? "Журнал МЭШ становится мельче, чтобы столбцы не прятались под панелью. Отключить это можно в «Настройки» → «Панель»."
      : "Столбцы журнала МЭШ не помещаются рядом с панелью? Уменьши страницу: Ctrl и «−».",
  };
  return text
    .replace(/\{(\w+)\}/g, (_, k) => values[k])
    .split("**")
    .map((part, k) => (k % 2 ? el("b", {}, part) : part));
}

/** То, что зависит от класса и настроек: пометки в списке, свои наборы ответов. */
function helpExtra(id) {
  const L = lessonById(state.selectedLessonId);
  if (id === "marks" && L && state.tab === "les") {
    return [el("b", { className: "h2" }, "Пометки в этом списке"), lessonLegend(L)];
  }
  return id === "survey" ? [el("b", { className: "h2" }, "Что в наборах"), presetsHelp()] : null;
}

/** Темы, где есть все слова запроса. Начало слова подходит: «оценк» найдёт «отметки». */
function findHelpTopics(query) {
  const plain = t => t.toLowerCase().replace(/ё/g, "е");
  const words = plain(query)
    .split(/[^а-яa-z0-9]+/)
    .filter(Boolean);
  return HELP_TOPICS.filter(x => {
    const text = plain([x.title, x.keys, ...x.lines].join(" "));
    return words.every(w => text.includes(w));
  });
}

function helpTopicCard(x, open) {
  return el(
    "div",
    { className: "sec" + (open ? " open" : "") },
    el(
      "button",
      {
        className: "sech",
        "aria-expanded": String(open),
        onclick: () => {
          state.helpTopic = open ? "all" : x.id;
          state.helpQuery = "";
          render();
        },
      },
      el("b", {}, x.title),
      el("small", { "aria-hidden": "true" }, open ? "▴" : "▾"),
    ),
    open &&
      el(
        "div",
        { className: "set secb" },
        guideLink("Показать на картинках", x.id, "link"),
        el(
          "ul",
          { className: "how" },
          x.lines.map(t => el("li", {}, helpLine(t))),
        ),
        helpExtra(x.id),
      ),
  );
}

/** Список тем: по запросу или весь. */
function helpList() {
  const query = (state.helpQuery || "").trim();
  if (!query) {
    return HELP_TOPICS.map(x => helpTopicCard(x, x.id === state.helpTopic));
  }
  const found = findHelpTopics(query);
  return found.length
    ? found.map(x => helpTopicCard(x, found.length < 3))
    : [el("div", { className: "s" }, "Не нашла. Попробуй одно слово: «точка», «файл», «средний».")];
}

/** Весь экран инструкции. */
function helpScreen() {
  const list = el("div", { className: "set" }, helpList());
  return el(
    "div",
    { className: "set howto" },
    screenTitle("Как пользоваться", () => toggleHelp()),
    guideLink("Подробно с картинками", null, "guide"),
    el("input", {
      type: "search",
      className: "spare keepf",
      placeholder: "Найти: точка, файл, средний…",
      "aria-label": "Поиск по инструкции",
      value: state.helpQuery || "",
      oninput: e => {
        state.helpQuery = e.target.value;
        list.replaceChildren(...helpList()); // поле не пересоздаём, чтобы не сбить ввод
      },
    }),
    list,
    settings.get().tips && el("button", { className: "link", onclick: resetTips }, "Показать подсказки заново"),
  );
}

// ===== src/page/mesh-page/journal-title.js =====
/**
 * Что открыто на странице МЭШ: журнал какого класса, расписание, какой урок в адресе.
 */

// Помощник переключили на другой класс — открываем его журнал и в самом МЭШ (только если сейчас открыт журнал)
const tidy = x =>
  String(x || "")
    .replace(/\s+/g, " ")
    .trim();

const urlIdsOf = l =>
  [
    ["g", l.groupId],
    ["s", l.subjectId],
    ["c", l.raw.class_unit_id],
  ].filter(([, v]) => v && String(v).length > 3);

const urlHasId = (u, v) => new RegExp("(^|\\D)" + v + "(?!\\d)").test(u);

/** Пока журнал внеурочки грузится, МЭШ пишет «Журнал внеурочной деятельности», а название группы ставит потом. */
const LOADING_TITLE = /^внеурочной деятельности$/i;

/** Класс, чей журнал открыт в МЭШ, или null: журнала нет или он ещё грузится. */
function journalTitle() {
  const x = document.evaluate(
    "//*[starts-with(normalize-space(text()),'Журнал ')]",
    document.body,
    null,
    XPathResult.FIRST_ORDERED_NODE_TYPE,
    null,
  ).singleNodeValue;
  const name = x ? tidy(x.textContent).slice(7) : null;
  return LOADING_TITLE.test(name || "") ? null : name;
}

// Полоска, если в МЭШ и в помощнике разные классы
const isSchedulePage = () =>
  !!document.evaluate(
    "//*[contains(text(),'асписание уроков')]",
    document.body,
    null,
    XPathResult.FIRST_ORDERED_NODE_TYPE,
    null,
  ).singleNodeValue;

/** Урок, указанный в адресе страницы. */
const scheduleItemIdInUrl = () => (location.href.match(/scheduleItemId=(\d+)/) || [])[1] || null;

// ===== src/page/mesh-page/open-journal.js =====
/**
 * Журнальчик → МЭШ: выбрали здесь класс, открываем его журнал на странице.
 */

function learnJournalUrl() {
  // запоминаем адрес журнала этого класса, а если в нём есть номер группы — и общий образец
  if (meshClass) {
    const o = settings.get();
    const q = location.pathname + location.search + location.hash;
    const m = (o.jmap = o.jmap || {});
    if (m[meshClass] !== q) {
      m[meshClass] = q;
      const k = Object.keys(m);
      if (k.length > 60) {
        delete m[k[0]];
      }
      settings.set(o);
    }
  }
  const l = state.lessons.find(x => tidy(x.group) === meshClass);
  const u = location.pathname + location.search + location.hash;
  if (!l || !urlHasId(u, l.groupId)) {
    return;
  }
  const o = settings.get();
  const tpl = urlIdsOf(l).reduce((t, [k, v]) => t.replace(new RegExp("(^|\\D)" + v + "(?!\\d)", "g"), `$1{${k}}`), u);
  if (o.jurl === tpl) {
    return;
  }
  o.jurl = tpl;
  settings.set(o);
}

let journalRequestId = 0;
let journalRequestedAt = 0; // когда попросили МЭШ открыть журнал; 0 — уже открылся или не вышло
let journalWanted = null; // какой

const JOURNAL_REACTS_MS = 2500; // МЭШ за это время хотя бы убирает прежний журнал
const JOURNAL_OPENS_MS = 9000; // и за столько открывает новый, даже медленный

/** Ждём журнал, который попросили сами. Всё, что МЭШ показывает по дороге, — не выбор учителя. */
const isJournalOpening = () => Date.now() - journalRequestedAt < JOURNAL_REACTS_MS + JOURNAL_OPENS_MS + 500;

// Адрес журнала класса: по общему образцу или запомненный с прошлого раза
function journalUrlOf(l) {
  if (l.activityId) {
    return `/teacher/ec/journal/activity/${l.activityId}/group/${l.groupId}`; // внеурочка
  }
  const o = settings.get();
  const m = o.jmap || {};
  const own = m[tidy(l.group)];
  let u = o.jurl;
  if (u) {
    for (const [k, v] of urlIdsOf(l)) {
      u = u.split(`{${k}}`).join(v);
    }
    if (!/\{[gsc]\}/.test(u) && u.startsWith("/")) {
      return u.replace(/(scheduleItemId=)\d+/, "$1" + l.id);
    }
  }
  return own && own.startsWith("/") && Object.values(m).filter(x => x === own).length === 1 ? own : null;
}

// Обычный адрес журнала в МЭШ: нужен, пока ни один журнал в этом браузере ещё не открывали
const usualJournalUrl = l => (l.groupId ? `/teacher/study-process/journal/grade/${l.groupId}` : null);

// Запасной путь: список классов на самой странице журнала
async function openViaClassList(want) {
  const press = e =>
    ["pointerdown", "mousedown", "pointerup", "mouseup", "click"].forEach(t =>
      e.dispatchEvent(
        new (t.startsWith("pointer") ? PointerEvent : MouseEvent)(t, {
          bubbles: true,
          cancelable: true,
          view: window,
          button: 0,
        }),
      ),
    );
  const vis = e => {
    const q = e.getBoundingClientRect();
    return q.width > 0 && q.height > 0;
  };
  const leaf = f =>
    [...document.body.querySelectorAll("*")].filter(e => !e.children.length && f(tidy(e.textContent)) && vis(e));
  const cur = meshClass;
  const box = leaf(t => t === cur)[0];
  if (!box) {
    return false;
  }
  press(box);
  await sleep(700);
  const opt = leaf(t => t === want)[0];
  if (!opt) {
    document.activeElement &&
      document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    press(document.body);
    return false;
  }
  press(opt);
  await sleep(2500);
  return journalTitle() === want;
}

/** Открыть журнал класса в МЭШ. asked — учитель нажал кнопку сам. */
async function openJournal(l, asked) {
  const page = !meshClass && pageClass;
  const plan = !meshClass && !page && isSchedulePage();
  if (
    !l ||
    (!meshClass && !plan && !page && !asked) ||
    (tidy(l.group) === meshClass && !(isJournalOpening() && journalWanted !== meshClass)) ||
    state.busy ||
    pendingClicks.size ||
    recording ||
    (!asked && (settings.get().nosync || state.commandText.trim()))
  ) {
    return;
  }
  if (page && !asked) {
    // в МЭШ открыта страница одного класса: ДЗ меняем на ДЗ, иначе открываем журнал
    if (isPageShown(page, l) || (await openHomeworkPage(l)) || page.gid === String(l.groupId)) {
      return;
    }
  }
  const my = ++journalRequestId;
  const want = tidy(l.group);
  const before = journalTitle();
  const known = journalUrlOf(l);
  const ok = () => {
    journalRequestedAt = 0;
    if (state.message && /^Открываю/.test(state.message.t)) {
      state.message = null;
    }
    render();
  };
  journalRequestedAt = Date.now();
  journalWanted = want;
  state.message = { t: `Открываю в МЭШ ${(core.classOf(l.group) || "").toUpperCase() || "журнал"}…` };
  render();
  if (!known && meshClass && (await openViaClassList(want).catch(() => false))) {
    if (my === journalRequestId) {
      ok();
    }
    return;
  }
  if (my !== journalRequestId) {
    return;
  }
  const u = known || usualJournalUrl(l);
  if (u) {
    history.pushState(null, "", u);
    dispatchEvent(new PopStateEvent("popstate", { state: null }));
    if (u.includes("#")) {
      dispatchEvent(new HashChangeEvent("hashchange"));
    }
    const askedAt = Date.now();
    let hasLeft = before === null;
    const isDone = () => {
      const title = journalTitle();
      hasLeft = hasLeft || title !== before;
      // пока ждали, учитель сам открыл в МЭШ третий журнал
      const isOvertaken = !!title && title !== want && title !== before && lastSiteTouchAt > askedAt;
      return my !== journalRequestId || title === want || isOvertaken;
    };
    (await waitFor(isDone, JOURNAL_REACTS_MS)) || (hasLeft && (await waitFor(isDone, JOURNAL_OPENS_MS)));
    if (my !== journalRequestId) {
      return;
    }
    if (journalTitle() === want || isDone()) {
      return ok();
    }
    // Сайт сам не переключился: перезагружаем страницу, урок, день и окно помощника сохранятся
    if (!state.busy && !pendingClicks.size && !state.commandText.trim()) {
      saveTabState();
      return location.reload();
    }
  }
  journalRequestedAt = 0;
  state.message = {
    warn: 1,
    t: `Не смогла сама открыть журнал ${l.group}. Открой его в МЭШ один раз, я запомню адрес.`,
  };
  render();
}

function mismatchNotice(L) {
  if (!meshClass && pageClass) {
    return pageMismatch(L);
  }
  if (!meshClass && L && !isJournalOpening() && isSchedulePage()) {
    return el(
      "div",
      { className: "msg warn row", style: "flex-wrap:nowrap" },
      el("span", { style: "flex:1" }, "В МЭШ открыто расписание."),
      el(
        "button",
        { disabled: state.loading || state.busy || pendingClicks.size > 0, onclick: () => openJournal(L, true) },
        `Открыть журнал ${(core.classOf(L.group) || "").toUpperCase()}`,
      ),
    );
  }
  if (!meshClass || !L || tidy(L.group) === meshClass || isJournalOpening()) {
    return null;
  }
  const c = g => (isClubName(g) ? g : (core.classOf(g) || g).toUpperCase());
  const a = c(meshClass);
  const b = c(L.group);
  const full = a === b;
  const off = state.loading || state.busy || pendingClicks.size > 0;
  return el(
    "div",
    { className: "msg warn apart" },
    el("div", {}, `В МЭШ открыт ${full ? meshClass : a}, а здесь ${full ? L.group : b}.`),
    el(
      "div",
      { className: "row" },
      el(
        "button",
        { disabled: off, onclick: () => openJournal(L, true) },
        full ? "Открыть этот в МЭШ" : `Открыть ${b} в МЭШ`,
      ),
      el(
        "button",
        { disabled: off, onclick: () => showMeshClass() },
        full ? "Показать здесь тот" : `Показать здесь ${a}`,
      ),
    ),
  );
}

// ===== src/page/mesh-page/follow-mesh.js =====
/**
 * МЭШ → Журнальчик: открыли на странице другой класс или расписание, панель переходит следом.
 */

// Показать в помощнике класс, чей журнал открыт в МЭШ: урок этого дня или последний прошедший
async function showMeshClass(sid) {
  const name = meshClass;
  const here = state.lessons.filter(l => tidy(l.group) === name);
  catchUpNeeded = false;
  if (isClubName(name) && !here.length) {
    return showMeshClub(name);
  }
  if (here.length) {
    return selectLesson((here.find(l => String(l.id) === String(sid)) || here[0]).id);
  }
  const known = !sid && Array.isArray(state.myClasses) && state.myClasses.find(x => tidy(x.group) === name);
  if (known) {
    return openDay(known.day, known.id, true, known.group);
  }
  state.message = { t: "Ищу последний урок этого класса…" };
  render();
  try {
    const is = (
      await loadMyLessons({
        from: shiftDay(today(), -60),
        to: sid ? shiftDay(today(), 60) : today(),
      })
    )
      .filter(i => tidy(i.group_name) === name)
      .sort((a, c) => dayOfItem(a).localeCompare(dayOfItem(c)) || String(a.time).localeCompare(String(c.time)));
    const last =
      is.find(i => sid && String(i.id) === String(sid)) ||
      is.filter(i => !i.givenAway && dayOfItem(i) <= today()).pop();
    if (meshClass !== name) {
      return;
    }
    if (last) {
      if (state.loading || state.busy || pendingClicks.size) {
        catchUpNeeded = true; // сейчас нельзя: повторим на следующей проверке
        return;
      }
      return openDay(dayOfItem(last), last.id, true, name);
    }
    state.message = { bad: 1, t: `За последние два месяца у тебя не было урока: ${name}` };
  } catch (e) {
    state.message = { bad: 1, t: e.message };
  }
  render();
}

/** Пришли с «Итогов»: показываем урок того же класса, этого дня или последний прошедший. */
function showCarriedClass() {
  const l = state.carriedClass;
  const L = lessonById(state.selectedLessonId);
  state.carriedClass = null;
  catchUpNeeded = false;
  if (L && L.groupId === l.groupId) {
    return;
  }
  const here = state.lessons.find(x => x.groupId === l.groupId);
  return here ? selectLesson(here.id) : l.day && openDay(l.day, l.id, true, l.group);
}

// В МЭШ открыли другой класс, пока была открыта другая вкладка: догоняем, когда вернулись на «Урок»
let catchUpNeeded = false;

function catchUp() {
  if (state.carriedClass && !state.loading && !state.busy && !pendingClicks.size) {
    return showCarriedClass();
  }
  if (!catchUpNeeded || !meshClass || settings.get().nosync || state.loading || state.busy) {
    return;
  }
  catchUpNeeded = false;
  const L = lessonById(state.selectedLessonId);
  if (!L || tidy(L.group) !== meshClass) {
    showMeshClass();
  }
}

// Открыла журнал класса — помощник сам переключается на сегодняшний урок этого класса
let meshClass = null;
let lastScheduleItemId = scheduleItemIdInUrl();
let meshClassSeen = false;

const initialPath = location.pathname;

/** Учитель что-то печатает, экран менять нельзя. */
const isTyping = () => {
  const a = ui.root.activeElement;
  return !!(
    state.commandText.trim() ||
    state.plan ||
    (a && /^(TEXTAREA|INPUT)$/.test(a.tagName) && a.type !== "checkbox" && a.value)
  );
};

function followMesh() {
  if (!isLoggedIn() || sessionEnded || meshRefresh.running || state.loading || state.busy || pendingClicks.size) {
    return;
  }
  const name = journalTitle();
  const sid = scheduleItemIdInUrl();
  const L = lessonById(state.selectedLessonId);
  if (isJournalOpening() && name !== journalWanted) {
    return; // МЭШ ещё в пути: прежний журнал или заставка
  }
  if (name && name === meshClass) {
    learnJournalUrl();
  }
  if (state.commandText.trim()) {
    return;
  }
  if (name === meshClass) {
    // тот же класс, но в МЭШ перешли на другой его урок
    const go =
      name &&
      sid &&
      sid !== lastScheduleItemId &&
      L &&
      tidy(L.group) === name &&
      String(L.id) !== sid &&
      !settings.get().nosync &&
      !isTyping() &&
      !isJournalOpening();
    lastScheduleItemId = sid;
    if (!go) {
      if (state.open && state.tab === "les" && !isTyping()) {
        catchUp();
      }
      return;
    }
    if (state.lessons.some(l => String(l.id) === sid)) {
      return selectLesson(state.lessons.find(l => String(l.id) === sid).id);
    }
    const x = mySchedule && (mySchedule.d || []).find(i => String(i.id) === sid && tidy(i.group_name) === name);
    if (x && state.tab === "les") {
      openDay(dayOfItem(x), x.id, true);
    }
    return;
  }
  const first = !meshClassSeen && location.pathname === initialPath;
  const fresh = sid !== lastScheduleItemId ? sid : null;
  lastScheduleItemId = sid;
  meshClass = name;
  state.carriedClass = null; // в МЭШ выбрали другой класс, он важнее
  if (name) {
    meshClassSeen = true;
    learnJournalUrl();
  }
  // «Итоги» забывает прежний выбор и берёт класс из МЭШ, даже если список классов загрузится позже.
  // Если журнал открывали отсюда, выбор учителя остаётся
  const askedHere = isJournalOpening() || (first && state.reloadedForJournal);
  if (name && state.tab === "per" && !askedHere && !settings.get().nosync) {
    state.quarterGroupId = null;
    loadQuarterClass(quarterClass());
  }
  if (name && state.clubId && !askedHere && !(state.clubs || []).some(c => tidy(c.group) === name)) {
    state.clubId = null; // в МЭШ ушли с внеурочки на другой журнал
    state.tab = onLessonsTab() ? "les" : state.tab;
  }
  const ls = state.lessons.filter(l => tidy(l.group) === name);
  const n = minuteOfViewedDay();
  if (state.open) {
    render();
  }
  if (!name || (L && tidy(L.group) === name)) {
    return;
  }
  if (ls.length) {
    return selectLesson(
      (
        ls.find(l => String(l.id) === sid) ||
        ls.find(l => core.mins(l.begin) <= n && n <= core.mins(l.end)) ||
        ls.filter(l => core.mins(l.end) < n).pop() ||
        ls[0]
      ).id,
    );
  }
  if ((state.clubs || []).some(c => tidy(c.group) === name) && onLessonsTab() && !settings.get().nosync) {
    if (openedClub() && tidy(openedClub().group) === name) {
      return;
    }
    return isTyping() ? void (catchUpNeeded = true) : showMeshClub(name);
  }
  // Этого класса сегодня нет: показываем его последний урок. Сразу после открытия страницы с уроками дня не прыгаем
  if (settings.get().nosync || isJournalOpening() || (first && state.lessons.length)) {
    return;
  }
  if (!state.open || state.tab !== "les" || isTyping()) {
    catchUpNeeded = true;
    return;
  }
  showMeshClass(fresh);
}

// В МЭШ открыли расписание — показываем сегодняшний день, а не тот урок, на котором остановились
let scheduleShown = false;

function watchSchedulePage() {
  if (meshRefresh.running) {
    return; // расписание мелькнуло, пока обновляли журнал
  }
  const now = !meshClass && !pageClass && !isGuestPage() && isSchedulePage();
  if (now === scheduleShown) {
    return;
  }
  if (!now) {
    scheduleShown = false;
    return;
  }
  if (!isLoggedIn() || state.loading || state.busy || pendingClicks.size) {
    return;
  } // дождёмся конца загрузки
  scheduleShown = true;
  const a = ui.root.activeElement;
  if (
    state.plan ||
    state.tab === "set" ||
    learningForm ||
    Date.now() - lastTouchAt < 3000 ||
    (a && /^(TEXTAREA|INPUT)$/.test(a.tagName) && a.value)
  ) {
    return;
  }
  state.tab = "day";
  state.homeworkOpen = {};
  if (state.chosenDate) {
    openDay(today());
  } else if (state.lessons.length) {
    setTab("day");
  } else {
    render();
  }
}

// ===== src/page/mesh-page/page-class.js =====
/**
 * Любая страница МЭШ, кроме журнала: к какому классу она относится. Журнал узнаёт follow-mesh.js.
 *
 * Экраны не перечисляем, правило общее. Сначала номера в адресе: урок, ДЗ или группа. Если их нет — название группы
 * в тексте страницы, и только когда группа там ровно одна: где классов несколько (расписание, списки), страница общая.
 * Похожее не угадываем. Какие страницы открывали и что о них поняли, видно в отчёте.
 */

/** Номер ДЗ или его задания → { gid, day }. Узнаём из ответов МЭШ. */
const homeworkLessons = new Map();

/** Группа и день → номер ДЗ: его страница в МЭШ. */
const homeworkPages = new Map();

/** Что открыто сейчас: { gid, group, day, lessonId, by, key } или null — журнал, общая или незнакомая страница. */
let pageClass = null;
const pageNotes = new Map(); // страница → как её узнали, для отчёта

function noteHomeworkLessons(list) {
  for (const w of list) {
    const day = w && w.group_id && core.isoDate(w.date_prepared_for);
    if (day) {
      homeworkPages.set(w.group_id + "|" + day, w.id);
      [w, ...(w.homework_entries || [])].forEach(x => homeworkLessons.set(String(x.id), { gid: w.group_id, day }));
    }
  }
}

/** Все свои группы, какие знаем: номер → название. */
function knownGroups() {
  const groups = new Map();
  const add = (id, name) => id && name && groups.set(String(id), tidy(name));
  ((mySchedule || {}).d || []).forEach(i => add(i.group_id, i.group_name));
  (Array.isArray(state.myClasses) ? state.myClasses : []).forEach(l => add(l.groupId, l.group));
  state.lessons.forEach(l => add(l.groupId, l.group));
  return groups;
}

/** По номерам в адресе. */
function classFromAddress(groups) {
  for (const id of (location.pathname + location.search + location.hash).match(/\d{4,}/g) || []) {
    const lesson = ((mySchedule || {}).d || []).find(i => String(i.id) === id);
    if (lesson) {
      return { gid: String(lesson.group_id), day: dayOfItem(lesson), lessonId: lesson.id, by: "урок в адресе" };
    }
    const homework = homeworkLessons.get(id);
    if (homework && groups.has(String(homework.gid))) {
      return { gid: String(homework.gid), day: homework.day, by: "ДЗ в адресе", homework: true };
    }
    if (groups.has(id)) {
      return { gid: id, by: "группа в адресе" };
    }
  }
  return null;
}

/** По тексту: название ровно одной группы. Открыто окно — смотрим только в нём. */
function classFromText(groups) {
  const names = [...groups].sort((a, b) => b[1].length - a[1].length); // «9-М 1гр» не должно найтись внутри «9-М 1гр Вакансия»
  const windows = [...document.querySelectorAll('[role="dialog"], [aria-modal="true"], dialog[open]')].filter(
    e => e.getClientRects().length,
  );
  const walker = document.createTreeWalker(windows.pop() || document.body, NodeFilter.SHOW_TEXT);
  const found = new Set();
  for (let n = 0; n < 6000 && walker.nextNode(); n++) {
    const node = walker.currentNode;
    if (node.data.length < 5 || node.data.length > 400 || /^(SCRIPT|STYLE)$/.test(node.parentElement.tagName)) {
      continue;
    }
    const text = tidy(node.data);
    const hit = names.find(([, name]) => text.includes(name));
    if (hit && node.parentElement.getClientRects().length) {
      found.add(hit[0]);
    }
    if (found.size > 1) {
      return null;
    }
  }
  return found.size ? { gid: [...found][0], by: "название на странице" } : null;
}

/** Прочитать страницу заново. */
function readPageClass() {
  const isJournal = !!journalTitle() || /\/journal\//.test(location.pathname);
  if (isJournal || isGuestPage()) {
    return null;
  }
  const groups = knownGroups();
  const found = classFromAddress(groups) || classFromText(groups);
  const path = location.pathname.replace(/[0-9a-f]{8}-[0-9a-f-]{20,}|\d{3,}/gi, "N");
  if (pageNotes.size < 40 || pageNotes.has(path)) {
    pageNotes.set(path, found ? found.by : pageNotes.get(path) || "класс не назван");
  }
  return found && { ...found, group: groups.get(found.gid), key: [location.pathname, found.gid, found.day].join("|") };
}

const PAGE_KEY = "meshHelperPage"; // страница, за которой уже перешли: выбор учителя после этого главнее, и после F5 тоже
let followedPage = null;

try {
  followedPage = sessionStorage.getItem(PAGE_KEY);
} catch {}

function markPageFollowed(key) {
  followedPage = key;
  try {
    sessionStorage.setItem(PAGE_KEY, key || "");
  } catch {}
}

/** Здесь открыт тот же класс (а если день известен — и тот же день). */
const isPageShown = (p, L) => !!L && String(L.groupId) === p.gid && (!p.day || p.day === state.day);

/** Перейти к уроку, о котором страница. */
async function showPageClass(p) {
  markPageFollowed(p.key);
  state.viewer = state.checkPupil = null;
  if (state.tab === "per") {
    const l = quarterClasses().find(x => String(x.groupId) === p.gid);
    if (l) {
      state.quarterGroupId = l.groupId;
      loadQuarterClass(l);
    }
    return render();
  }
  const isIt = l => (p.lessonId ? String(l.id) === String(p.lessonId) : String(l.groupId) === p.gid);
  const here = (!p.day || p.day === state.day) && state.lessons.find(isIt);
  state.tab = "les";
  if (p.homework) {
    state.checkOpen = p.gid + "|" + p.day;
    state.checkIfAny = true;
  }
  if (here) {
    return selectLesson(here.id);
  }
  try {
    const range = p.day ? { from: p.day, to: p.day } : { from: shiftDay(today(), -60), to: today() };
    const known = p.lessonId && { id: p.lessonId, day: p.day };
    const items = known
      ? []
      : (await loadMyLessons(range))
          .filter(i => String(i.group_id) === p.gid && !i.givenAway)
          .sort((a, b) => dayOfItem(a).localeCompare(dayOfItem(b)));
    const last = p.day ? items[0] : items.pop();
    const to = known || (last && { id: last.id, day: dayOfItem(last) });
    if (!pageClass || pageClass.key !== p.key) {
      return; // пока искали, в МЭШ ушли дальше
    }
    if (to) {
      return openDay(to.day, to.id, true, p.group);
    }
    state.message = { warn: 1, t: `Не нашла урок ${p.group}${p.day ? ` ${dayShort(p.day)}` : ""}.` };
  } catch (e) {
    state.message = { bad: 1, t: e.message };
  }
  render();
}

/** Каждые две секунды: сменилась страница — переходим следом. */
function followPage() {
  if (!isLoggedIn() || sessionEnded || !state.open || meshRefresh.running || isJournalOpening()) {
    return;
  }
  const before = pageClass && pageClass.key;
  pageClass = readPageClass();
  if ((pageClass && pageClass.key) !== before) {
    render();
  }
  if (!pageClass) {
    if (journalTitle() || isSchedulePage()) {
      markPageFollowed(null); // вернётся на ту же страницу — перейдём снова
    }
    return;
  }
  if (pageClass.key === followedPage || settings.get().nosync) {
    return;
  }
  if (state.loading || state.busy || pendingClicks.size || isTyping()) {
    return; // дождёмся
  }
  const isQuarter = state.tab === "per";
  if (!onLessonsTab() && !isQuarter) {
    return markPageFollowed(pageClass.key); // «Дела» и настройки не перебиваем, о разных классах скажет полоска
  }
  if (
    !isQuarter &&
    state.tab === "les" &&
    !pageClass.homework &&
    isPageShown(pageClass, lessonById(state.selectedLessonId))
  ) {
    return markPageFollowed(pageClass.key);
  }
  showPageClass(pageClass);
}

/**
 * Выбрали здесь другой класс, а в МЭШ открыта страница ДЗ: открываем там ДЗ этого класса к этому уроку.
 * false — такого ДЗ нет, пусть откроется журнал.
 */
async function openHomeworkPage(l) {
  const id = isTaskPage() && homeworkPages.get(l.groupId + "|" + state.day);
  if (!id) {
    return false;
  }
  const path = location.pathname.replace(/(home-?tasks?\/)\d+/i, "$1" + id);
  const gid = String(l.groupId);
  const before = pageClass.gid;
  const old = classFromText(knownGroups());
  markPageFollowed([path, gid, state.day].join("|")); // это наш переход, следом за ним панель не двигаем
  if (path === location.pathname) {
    return true;
  }
  history.pushState(null, "", path);
  dispatchEvent(new PopStateEvent("popstate", { state: null }));
  const shown = () => (classFromText(knownGroups()) || {}).gid;
  const isOpened = await waitFor(() => location.pathname !== path || shown() === gid, 5000);
  // адрес новый, а на странице прежний класс: МЭШ сам не переключился
  if (!isOpened && old && before !== gid && shown() === before && !state.busy && !pendingClicks.size) {
    saveTabState();
    location.reload();
  }
  return true;
}

/** Полоска в уроке: на странице МЭШ один класс, а здесь другой. */
function pageMismatch(L) {
  const p = pageClass;
  if (!p || !L || isPageShown(p, L) || (p.key !== followedPage && !settings.get().nosync)) {
    return null; // совпало или сейчас перейдём сами
  }
  const short = g => (core.classOf(g) || g).toUpperCase();
  const other = short(p.group) === short(L.group) ? p.group : short(p.group);
  const day = p.day && p.day !== state.day ? `, ${dayShort(p.day)}` : "";
  const off = state.loading || state.busy || pendingClicks.size > 0;
  return el(
    "div",
    { className: "msg warn apart" },
    el("div", {}, `На странице МЭШ ${other}${day}, а здесь ${short(L.group)}.`),
    el(
      "div",
      { className: "row" },
      el("button", { disabled: off, onclick: () => showPageClass(p) }, `Показать здесь ${other}`),
      el("button", { disabled: off, onclick: () => openJournal(L, true) }, `Открыть журнал ${short(L.group)}`),
    ),
  );
}

// ===== src/page/mesh-page/refresh-journal.js =====
/**
 * Журнальчик → МЭШ: показать в таблице журнала то, что мы записали, без F5.
 *
 * Таблица МЭШ читает отметки, только когда журнал открывают. Поэтому уводим страницу на расписание и сразу
 * возвращаем на тот же адрес: МЭШ открывает журнал заново и сам запрашивает свежие данные. Цифры в чужую таблицу
 * не дорисовываем: в ней должно быть только то, что действительно сохранилось.
 *
 * Не вышло — остаётся кнопка «↻» в нижней строке.
 */

const AWAY_PATH = "/teacher/account/schedule";
const QUIET_AFTER_CHANGE = 1800; // ждём, пока закончат ставить отметки подряд
const QUIET_AFTER_TOUCH = 3000; // и пока не трогают саму таблицу МЭШ

const MAX_ATTEMPTS = 3; // сколько раз подряд пробуем показать одно и то же изменение, дальше остаётся «↻»

const meshRefresh = {
  running: false,
  timer: 0,
  changedAt: 0,
  attempts: 0,
  failures: 0,
  reads: [],
  note: "не нужно было",
};
let lastSiteTouchAt = 0;

for (const type of ["pointerdown", "keydown", "wheel"]) {
  addEventListener(
    type,
    e => {
      if (!e.isTrusted || !ui.host || !e.composedPath().includes(ui.host)) {
        lastSiteTouchAt = Date.now();
      }
    },
    { capture: true, passive: true },
  );
}

/** В МЭШ записали новое: таблица на странице устарела. */
function markJournalStale() {
  state.journalStale = true;
  meshRefresh.changedAt = Date.now();
  meshRefresh.attempts = 0;
  planMeshRefresh();
}

function planMeshRefresh(delay = 500) {
  clearTimeout(meshRefresh.timer);
  meshRefresh.timer = setTimeout(() => {
    if (
      !state.journalStale ||
      meshRefresh.running ||
      meshRefresh.failures > 1 ||
      meshRefresh.attempts >= MAX_ATTEMPTS
    ) {
      return;
    }
    if (canRefreshMesh()) {
      refreshMeshJournal();
    } else {
      planMeshRefresh();
    }
  }, delay);
}

/** Поверх журнала открыто окно МЭШ: карточка урока, выбор отметки, ДЗ. */
function isMeshWindowOpen() {
  if ([...document.querySelectorAll("[role=dialog], [aria-modal=true]")].some(e => e.getClientRects().length)) {
    return true;
  }
  return document.elementsFromPoint(innerWidth / 3, innerHeight / 2).some(e => {
    const q = e.getBoundingClientRect();
    return (
      e !== ui.host &&
      e !== document.body &&
      getComputedStyle(e).position === "fixed" &&
      q.width > innerWidth * 0.4 &&
      q.height > innerHeight * 0.5 &&
      !e.textContent.includes("Журнал ")
    );
  });
}

function canRefreshMesh() {
  const now = Date.now();
  const focus = document.activeElement;
  return (
    !document.hidden &&
    !sessionEnded &&
    !recording &&
    !state.busy &&
    !state.loading &&
    !pendingClicks.size &&
    !isTyping() &&
    now - meshRefresh.changedAt >= QUIET_AFTER_CHANGE &&
    now - lastSiteTouchAt >= QUIET_AFTER_TOUCH &&
    !isJournalOpening() &&
    !!meshClass &&
    journalTitle() === meshClass &&
    !(focus && focus !== ui.host && (/^(INPUT|TEXTAREA|SELECT)$/.test(focus.tagName) || focus.isContentEditable)) &&
    !isMeshWindowOpen()
  );
}

/** Страница МЭШ прочитала что-то из журнала: по этому видно, что данные свежие, а не из памяти. */
function noteSiteRead(url) {
  if (meshRefresh.running) {
    const { pathname, searchParams } = new URL(url, location.href);
    meshRefresh.reads.push(
      pathname + (searchParams.has("group_ids") || searchParams.has("ec_group_ids") ? " (класс)" : ""),
    );
  }
}

async function waitFor(check, ms) {
  for (const end = Date.now() + ms; Date.now() < end; await sleep(25)) {
    if (check()) {
      return true;
    }
  }
  return !!check();
}

/** Сказать сайту, что адрес сменился. Записей в истории браузера не прибавляется. */
function siteGoTo(url, historyState) {
  history.replaceState(historyState, "", url);
  dispatchEvent(new PopStateEvent("popstate", { state: historyState }));
}

/** Запомнить, докуда долистали страницу и таблицу. Возвращает функцию, которая ставит всё на место. */
function rememberScroll() {
  const pathTo = e => {
    const steps = [];
    for (; e && e !== document.documentElement; e = e.parentElement) {
      steps.unshift(`${e.tagName.toLowerCase()}:nth-child(${[...e.parentElement.children].indexOf(e) + 1})`);
    }
    return "html > " + steps.join(" > ");
  };
  const page = document.scrollingElement;
  const spots = [...document.body.querySelectorAll("*")]
    .filter(e => (e.scrollLeft || e.scrollTop) && e !== ui.host && e !== page)
    .map(e => ({ path: pathTo(e), left: e.scrollLeft, top: e.scrollTop }));
  const [left, top] = [page.scrollLeft, page.scrollTop];
  return () => {
    page.scrollTo(left, top);
    for (const spot of spots) {
      const e = document.querySelector(spot.path);
      if (e) {
        e.scrollLeft = spot.left;
        e.scrollTop = spot.top;
      }
    }
  };
}

async function refreshMeshJournal() {
  const name = meshClass;
  const url = location.pathname + location.search + location.hash;
  const historyState = history.state;
  const request = journalRequestId;
  const startedAt = Date.now();
  const restoreScroll = rememberScroll();
  let ours = AWAY_PATH;
  // учитель сам перешёл в другое место, здесь или в МЭШ: дальше не вмешиваемся
  const isOvertaken = () => {
    const title = journalTitle();
    return (
      request !== journalRequestId ||
      location.pathname !== new URL(ours, location.href).pathname ||
      (!!title && title !== name)
    );
  };
  // расписание тоже читает отметки, но за неделю; журнал спрашивает их по классу
  const isFresh = () => meshRefresh.reads.some(path => /\/(marks|ec_attendances) \(класс\)$/.test(path));
  const failed = note => {
    meshRefresh.failures++;
    meshRefresh.note = note;
  };
  meshRefresh.running = true;
  meshRefresh.attempts++;
  meshRefresh.reads = [];
  try {
    siteGoTo(AWAY_PATH, null);
    const left = await waitFor(() => isOvertaken() || journalTitle() !== name, 3000);
    if (isOvertaken()) {
      return;
    }
    ours = url;
    siteGoTo(url, historyState);
    if (!left) {
      return failed("страница не отозвалась на смену адреса");
    }
    const back = await waitFor(() => isOvertaken() || journalTitle() === name, 10000);
    if (isOvertaken()) {
      return;
    }
    if (!back) {
      // журнал не вернулся: оставить учителя на пустой странице нельзя
      failed("журнал не вернулся, страница перезагружена");
      await waitFor(() => !state.busy && !pendingClicks.size, 20000);
      saveTabState();
      return location.reload();
    }
    const backAt = Date.now();
    await waitFor(() => {
      if (!isOvertaken() && lastSiteTouchAt < startedAt) {
        restoreScroll();
      }
      return isOvertaken() || (isFresh() && Date.now() - backAt > 2500);
    }, 6000);
    if (!isFresh()) {
      return failed("журнал открылся, но отметки не перечитал");
    }
    meshRefresh.failures = 0;
    meshRefresh.note = `обновился за ${backAt - startedAt} мс`;
    state.journalStale = meshRefresh.changedAt > startedAt;
  } finally {
    meshRefresh.running = false;
    renderFoot();
    if (state.journalStale) {
      planMeshRefresh();
    }
  }
}

// ===== src/page/mesh-page/site-changes.js =====
/**
 * МЭШ → Журнальчик: учитель поставил, исправил или убрал что-то руками в самом МЭШ, и панель перечитывает журнал.
 *
 * Ответу сайта не верим и по нему ничего не дорисовываем: на удаление МЭШ отвечает пустотой, а новое может
 * появиться в журнале через секунду-другую. Поэтому ждём, пока закончат нажимать, читаем, и если изменения ещё не
 * видно, читаем снова. Наши собственные записи сюда не попадают: api() ходит мимо перехвата.
 */

const SITE_CHANGE_KINDS = [
  ["marks", /\/marks(\/\d+)?$/],
  ["marks", /\/attendances(\/\d+)?$/],
  ["finals", /\/final_marks(\/\d+)?$/],
  ["homework", /\/(homeworks|homework_entries|homework_absences)(\/\d+)?$/],
];

const PULL_QUIET = 900; // ждём, пока закончат нажимать подряд
const PULL_AGAIN = [2000, 4000]; // журнал отстал: сколько ждать до следующего чтения
const AWAY_LONG = 20000; // столько не было на вкладке — могли поправить в другом месте

const siteChanges = {
  kinds: new Set(),
  removed: new Set(),
  timer: 0,
  tries: 0,
  again: false,
  homeworkRemoved: false,
  log: [],
};

/** Сайт что-то записал в журнал. */
function noteSiteWrite(method, url) {
  const { pathname } = new URL(url, location.href);
  const [kind] = SITE_CHANGE_KINDS.find(([, path]) => path.test(pathname)) || [];
  if (method === "GET" || !kind) {
    return;
  }
  const id = (pathname.match(/\/(\d+)$/) || [])[1];
  if (method === "DELETE" && kind === "homework") {
    siteChanges.homeworkRemoved = true;
  }
  if (method === "DELETE" && id) {
    siteChanges.removed.add(id);
  }
  siteChanges.kinds.add(kind);
  // у новой записи и у ДЗ по экрану не понять, дошло ли, поэтому просто читаем второй раз
  siteChanges.again = method !== "DELETE" || kind === "homework";
  siteChanges.tries = 0;
  siteChanges.log.push(`${method} ${pathname.replace(/\d{3,}/g, "N")}`);
  siteChanges.log.splice(0, siteChanges.log.length - 8);
  planPull(PULL_QUIET);
}

function planPull(delay) {
  clearTimeout(siteChanges.timer);
  siteChanges.timer = setTimeout(pullSiteChanges, delay);
}

/** Все номера, которые панель сейчас показывает: отметки и Н уроков дня, итоги. */
function shownIds() {
  const ids = new Set([...finalMarks].filter(([, f]) => !f.del).map(([id]) => String(id)));
  for (const marks of Object.values(state.marks)) {
    Object.values(marks || {})
      .flat()
      .forEach(m => ids.add(String(m.id)));
  }
  for (const away of Object.values(absences)) {
    Object.values(away || {}).forEach(a => (a.all || [a]).forEach(x => ids.add(String(x.id))));
  }
  return ids;
}

/** Классы, которых могла коснуться правка: открытый в МЭШ, на «Уроках» и на «Итогах». */
function classesOnScreen() {
  const all = [meshClassIn(quarterClasses()), lessonById(state.selectedLessonId), quarterClass()].filter(Boolean);
  return [...new Map(all.map(l => [l.groupId, l])).values()];
}

/** ДЗ класса заново. Убрали в МЭШ — снимаем и своё «задано». */
async function pullHomework(l, removed) {
  const before = homeworkInfo[homeworkKey(l)] || {};
  const had = (before.items || []).length > 0 || before.none || homeworkSettings().hw.done[l.groupId];
  const now = await loadHomework(l, true);
  if (removed && had && !now.items.length && !now.none) {
    markHomeworkDone(l.groupId, false);
    cancelAutoSend(l.groupId); // убрала сама — автоотправка не должна задать его снова
  }
}

async function pullSiteChanges() {
  if (!isLoggedIn() || sessionEnded || !siteChanges.kinds.size) {
    return;
  }
  if (state.busy || state.loading || pendingClicks.size) {
    return planPull(500);
  }
  const kinds = new Set(siteChanges.kinds);
  siteChanges.kinds.clear();
  const classes = classesOnScreen();
  const groups = new Set(classes.map(l => l.groupId));
  const reads = [];
  if (kinds.has("marks")) {
    state.marksLoadedAt = {};
    const lessons = state.lessons.filter(l => groups.has(l.groupId) && state.marks[l.id]);
    reads.push(...lessons.map(l => loadMarks(l.id)));
  }
  if (kinds.has("marks") || kinds.has("finals")) {
    Object.keys(finalsLoadedAt).forEach(k => delete finalsLoadedAt[k]);
    reads.push(...classes.map(l => loadMarkCount(l, true)));
  }
  if (kinds.has("homework")) {
    Object.values(homeworkInfo).forEach(x => (x.at = 0)); // остальные классы перечитаются, когда их откроют
    reads.push(...classes.map(l => pullHomework(l, siteChanges.homeworkRemoved)));
  }
  await Promise.allSettled(reads);
  render();
  siteChanges.homeworkRemoved = siteChanges.homeworkRemoved && siteChanges.again;
  const shown = shownIds();
  const late = siteChanges.again || [...siteChanges.removed].some(id => shown.has(id));
  siteChanges.again = false;
  if (late && siteChanges.tries < PULL_AGAIN.length) {
    kinds.forEach(k => siteChanges.kinds.add(k));
    return planPull(PULL_AGAIN[siteChanges.tries++]);
  }
  siteChanges.removed.clear();
}

let hiddenAt = 0;

// Вернулись на вкладку: пока её не было видно, журнал могли поправить с телефона или из соседней вкладки
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    hiddenAt = Date.now();
  } else if (hiddenAt && Date.now() - hiddenAt > AWAY_LONG) {
    ["marks", "finals", "homework"].forEach(k => siteChanges.kinds.add(k));
    planPull(300);
  }
});

// ===== src/page/mesh-page/zoom-and-dock.js =====
/**
 * Панель сбоку и масштаб вкладки.
 * Страница сужается, а чтобы журнал не терял столбцы, вкладка становится мельче (service-worker.js меняет масштаб браузера).
 * Панель при этом увеличивается в 1/zoomFactor раз и на глаз остаётся прежней.
 */

// Помощник — боковая панель на всю высоту, страница МЭШ ужимается слева от неё и ничего не закрыто.
// Свёрнутый помощник — только кнопка у края, её можно двигать вверх и вниз. Если перетащить за шапку, это снова плавающее окно.
const PANEL_WIDTH = 404;

// Чтобы МЭШ не терял столбцы, вкладка становится мельче (масштаб браузера), а сам помощник остаётся прежнего размера.
let zoomFactor = 1;
let zoomRequestId = 0;
let zoomRetries = 0;
let requestedZoom = null;
let zoomAnsweredId = 0;
let dockedWidth = 0;
let panelVisible = false;
let showTimer = null;
let pendingZoom = null;
let zoomUnavailable = false; // zoomFactor — во сколько раз вкладка мельче обычного

// После F5 вкладка уже мелкая: узнаём это сразу, а не после ответа браузера
try {
  const z = JSON.parse(sessionStorage.getItem("meshHelperZoom") || "{}");
  const k = devicePixelRatio / z.d;
  if (z.d > 0 && Math.abs(k - z.set / z.base) < 0.02) {
    zoomFactor = z.set / z.base;
  }
} catch {}

// Панель и масштаб меняются одним движением: панель ждёт, пока браузер сменит масштаб (не дольше 0,6 с), и встаёт в том же кадре
const showPanelNow = () => {
  if (showTimer) {
    clearTimeout(showTimer);
  }
  showTimer = null;
  if (panelVisible !== isPanelWanted()) {
    panelVisible = isPanelWanted();
    render();
  }
};

const onZoomApplied = () => {
  // пришло изменение размера: это наш масштаб или она сама тянет окно?
  if (!pendingZoom || Math.abs(innerWidth * pendingZoom.k - pendingZoom.w) > pendingZoom.w * 0.015) {
    return false;
  }
  zoomFactor = pendingZoom.k;
  pendingZoom = null;
  dockedWidth = -1;
  if (showTimer) {
    clearTimeout(showTimer);
    showTimer = null;
    panelVisible = isPanelWanted();
    render(true);
  } else {
    dockPanel(0, true);
  }
  return true;
};

let wokenAt = 0;

const wakeServiceWorker = () => {
  if (CAN_ZOOM && Date.now() - wokenAt > 15000) {
    wokenAt = Date.now();
    dispatchEvent(new CustomEvent("meshHelperFit", { detail: '{"wake":1}' }));
  }
}; // браузер усыпляет расширение, будим заранее

const realWidth = () => innerWidth * zoomFactor;
const realHeight = () => innerHeight * zoomFactor;
const isWideScreen = () => realWidth() >= 1000;

/** Ширина панели. */
const panelWidth = () => Math.round(Math.max(360, Math.min(settings.get().w || PANEL_WIDTH, realWidth() - 560)));

/** Каким должен быть масштаб сейчас. */
const wantedZoom = () => {
  const st = settings.get();
  const W = realWidth();
  return !CAN_ZOOM || !state.open || isGuestPage() || st.pos || st.nodock || st.nofit || !isWideScreen()
    ? 1
    : Math.round(Math.max(0.65, Math.min(1, (W - panelWidth()) / Math.min(W, 1280))) * 100) / 100;
};

/** Попросить браузер сменить масштаб вкладки. */
function requestZoom() {
  const k = wantedZoom();
  if (requestedZoom === k) {
    return;
  }
  requestedZoom = k;
  let z = {};
  try {
    z = JSON.parse(sessionStorage.getItem("meshHelperZoom") || "{}");
  } catch {}
  if (k === 1 && !z.set) {
    return;
  }
  const n = ++zoomRequestId;
  pendingZoom = Math.abs(k - zoomFactor) > 0.005 ? { k, w: realWidth() } : null;
  const got = e => {
    let d;
    try {
      d = JSON.parse(e.detail);
    } catch {
      return;
    }
    if (d.n !== n) {
      return;
    }
    removeEventListener("meshHelperFitted", got);
    zoomAnsweredId = n;
    if (d.err || !(d.set > 0)) {
      zoomUnavailable = !!d.err;
      pendingZoom = null;
      return showPanelNow();
    }
    try {
      k === 1
        ? sessionStorage.removeItem("meshHelperZoom")
        : sessionStorage.setItem(
            "meshHelperZoom",
            JSON.stringify({
              base: d.base,
              set: d.set,
              d: devicePixelRatio / (pendingZoom ? zoomFactor : d.set / d.base),
            }),
          );
    } catch {}
    const end = () => {
      if (n !== zoomRequestId) {
        return;
      }
      const kk = d.set / d.base;
      const same = Math.abs(kk - zoomFactor) < 0.005;
      pendingZoom = null;
      zoomFactor = kk;
      if (!same) {
        dockedWidth = -1;
        dockPanel();
      }
      showPanelNow();
    };
    if (pendingZoom) {
      pendingZoom.k = d.set / d.base;
      if (!onZoomApplied()) {
        return setTimeout(() => {
          if (pendingZoom) {
            end();
          }
        }, 300);
      }
    }
    end();
  };
  addEventListener("meshHelperFitted", got);
  dispatchEvent(new CustomEvent("meshHelperFit", { detail: JSON.stringify({ n, k, base: z.base, set: z.set }) }));
  // при загрузке страницы мостик может ещё не проснуться, а браузер сбросить масштаб: переспросим
  setTimeout(() => {
    if (n !== zoomRequestId || zoomRetries > 5) {
      return;
    }
    if (zoomAnsweredId !== n || (n === 1 && k < 1)) {
      zoomRetries++;
      removeEventListener("meshHelperFitted", got);
      requestedZoom = null;
      dockPanel();
    }
  }, 700);
}

/** Расставить панель и страницу. w — ширина, пока тянут край. */
function dockPanel(w, quiet) {
  const b = document.body;
  const st = settings.get();
  const pos = st.pos;
  const side = !st.nodock && isWideScreen() && !isGuestPage();
  const full = side && !pos;
  const x = ui.box.style;
  const H = realHeight();
  if (!b) {
    return;
  }
  if (!w) {
    requestZoom();
  }
  x.zoom = ui.tab.style.zoom = String(1 / zoomFactor); // внутри помощника все размеры — «настоящие», до уменьшения
  ui.box.classList.toggle("side", full);
  ui.grip.hidden = !full;
  ui.tab.style.bottom = Math.max(8, Math.min(H - 190, st.tabY === undefined ? 110 : st.tabY)) + "px";
  const pw = w || panelWidth();
  if (full) {
    x.left = x.top = x.maxHeight = x.right = "";
    x.width = pw + "px";
    x.height = H + "px";
  } else {
    const bw = Math.min(PANEL_WIDTH, realWidth() - 24);
    const top = pos ? Math.max(0, Math.min(H - 120, pos[1])) : 72;
    x.width = x.height = "";
    x.left = pos ? Math.max(0, Math.min(realWidth() - bw, pos[0])) + "px" : "";
    x.right = pos ? "auto" : "";
    x.top = top + "px";
    x.maxHeight = H - top - 12 + "px";
  }
  const off = panelVisible && full ? pw : 0;
  if (dockedWidth === off && (!off || b.style.width)) {
    return;
  }
  if (off) {
    const c = getComputedStyle(b);
    const mg = parseFloat(c.marginLeft) || 0;
    b.style.setProperty("width", `calc(100% - ${off / zoomFactor + mg}px)`, "important");
    b.style.setProperty("min-width", "0", "important");
  } else {
    b.style.removeProperty("width");
    b.style.removeProperty("min-width");
  }
  dockedWidth = off;
  updateSiteMenuSoon();
  squeezeOverlays(true);
  if (!w && !quiet) {
    setTimeout(() => dispatchEvent(new Event("resize")), 0);
  }
}

addEventListener("resize", e => {
  if (ui && e.isTrusted && !onZoomApplied()) {
    dockPanel();
  }
});

// ===== src/page/mesh-page/site-menu.js =====
/**
 * Левое меню МЭШ: складываем его, пока открыта панель, и возвращаем потом.
 */

// Синее меню МЭШ слева: пока открыт Журнальчик, складываем его в полоску значков его же кнопкой, потом возвращаем.
// Открыла меню сама — не трогаем. Кнопку ищем по месту: правый верхний угол меню, без текста и без ссылки
const siteMenu = { on: false, mine: false, keep: false, tries: 0, at: 0, tap: 0, px: 999, py: 0, note: "не искала" };

/** elementFromPoint, который заглядывает в Shadow DOM. */
const deepElementFromPoint = (x, y) => {
  let e = document.elementFromPoint(x, y);
  while (e && e.shadowRoot && e !== ui.host) {
    const d = e.shadowRoot.elementFromPoint(x, y);
    if (!d || d === e) {
      break;
    }
    e = d;
  }
  return e;
};

const parentThroughShadow = e =>
  e.parentElement || (e.getRootNode() instanceof ShadowRoot ? e.getRootNode().host : null);

/** Найти меню; strip — искать сложенную полоску. */
function findSiteMenu(strip) {
  for (const y of [0.5, 0.35, 0.7]) {
    let hit = null;
    for (
      let e = deepElementFromPoint(strip ? 12 : 90, innerHeight * y);
      e && e !== document.body;
      e = parentThroughShadow(e)
    ) {
      const q = e.getBoundingClientRect();
      if (
        q.left > -3 &&
        q.left < 4 &&
        q.height > innerHeight * 0.45 &&
        (strip ? q.width > 28 && q.width < 120 : q.width > 160 && q.width < 400)
      ) {
        hit = e;
      }
    }
    if (
      hit &&
      (strip ||
        /расписание|рабочий стол|мои инструменты/i.test(
          (hit.textContent || "") + (hit.shadowRoot ? hit.shadowRoot.textContent : ""),
        ))
    ) {
      return hit;
    }
  }
  return null;
}

/** Найти кнопку, которая складывает меню. */
function findSiteMenuButton(box, strip) {
  const q = box.getBoundingClientRect();
  const xs = strip
    ? [q.width / 2, q.width / 2 - 7, q.width / 2 + 7]
    : [36, 30, 42, 24, 48, 18, 54, 60].map(d => q.width - d);
  let top = null;
  for (let y = Math.max(0, q.top) + 3; y < Math.max(0, q.top) + 170; y += 4) {
    for (const x of xs) {
      const e = deepElementFromPoint(q.left + x, y);
      if (!e) {
        continue;
      }
      let link = false;
      let inside = false;
      for (let a = e; a; a = parentThroughShadow(a)) {
        if (a === box) {
          inside = true;
          break;
        }
        if (/^(A|INPUT|SELECT|TEXTAREA)$/.test(a.tagName)) {
          link = true;
        }
      }
      if (!inside) {
        continue;
      }
      if (top === null) {
        top = y;
      }
      if (strip && y > top + 34) {
        return null;
      }
      const w = e.getBoundingClientRect();
      if (e === box || link || w.width > 60 || w.height > 60 || w.width < 3 || (e.textContent || "").trim()) {
        continue;
      }
      return e;
    }
  }
  return null;
}

const simulateClick = e =>
  ["pointerdown", "mousedown", "pointerup", "mouseup", "click"].forEach(t =>
    e.dispatchEvent(
      new (t.startsWith("pointer") ? PointerEvent : MouseEvent)(t, {
        bubbles: true,
        composed: true,
        cancelable: true,
        view: window,
        button: 0,
      }),
    ),
  );

/**
 * Меню складывается сразу, а не тянется: иначе МЭШ на каждом шаге заново раскладывает журнал и страница прыгает.
 * Не ноль, а 1 мс: МЭШ может ждать конца анимации.
 */
function skipMenuAnimation(box) {
  const roots = new Set([document.head]);
  for (let e = box; e; e = parentThroughShadow(e)) {
    if (e.shadowRoot) {
      roots.add(e.shadowRoot);
    }
    if (e.getRootNode() instanceof ShadowRoot) {
      roots.add(e.getRootNode());
    }
  }
  for (const root of roots) {
    const style = document.createElement("style");
    style.textContent =
      "*,*::before,*::after{transition-duration:1ms!important;transition-delay:0s!important;" +
      "animation-duration:1ms!important;animation-delay:0s!important}";
    root.append(style);
    setTimeout(() => style.remove(), 700);
  }
}

/** Сложить или вернуть меню, если пора. */
function updateSiteMenu() {
  if (!ui || showTimer || pendingZoom) {
    return;
  }
  const on = panelVisible && dockedWidth > 0 && !settings.get().nomenu;
  const now = performance.now();
  if (on !== siteMenu.on) {
    siteMenu.on = on;
    siteMenu.keep = false;
    siteMenu.tries = 0;
    siteMenu.at = 0;
  }
  if (!on && !siteMenu.mine) {
    return;
  }
  if (now - siteMenu.at < 1200) {
    return;
  }
  const box = findSiteMenu(false);
  if (!on) {
    siteMenu.mine = false;
    if (box) {
      return;
    }
    const st = findSiteMenu(true);
    const b = st && findSiteMenuButton(st, true);
    if (b) {
      skipMenuAnimation(st);
      simulateClick(b);
    }
    return;
  }
  if (!box) {
    if (now - siteMenu.tap > 3000) {
      siteMenu.keep = false;
    }
    return;
  }
  if (siteMenu.tap && now - siteMenu.tap < 3000) {
    siteMenu.keep = true;
    siteMenu.mine = false;
  }
  const q = box.getBoundingClientRect();
  if (siteMenu.keep || siteMenu.tries > 2 || (siteMenu.px < q.right && siteMenu.py > q.top)) {
    return;
  }
  const b = findSiteMenuButton(box, false);
  siteMenu.tries++;
  siteMenu.at = now;
  siteMenu.note =
    `меню ${Math.round(q.width)}×${Math.round(q.height)}, попытка ${siteMenu.tries}: ` +
    (b
      ? "нажала " +
        [b, parentThroughShadow(b), parentThroughShadow(parentThroughShadow(b) || b)]
          .filter(Boolean)
          .map(e => e.tagName.toLowerCase() + "." + String(e.getAttribute("class") || "").slice(0, 60))
          .join(" < ")
      : "кнопку не нашла");
  if (b) {
    siteMenu.mine = true;
    skipMenuAnimation(box);
    simulateClick(b);
  }
}

addEventListener(
  "pointermove",
  e => {
    siteMenu.px = e.clientX;
    siteMenu.py = e.clientY;
  },
  { capture: true, passive: true },
);

addEventListener(
  "pointerdown",
  e => {
    if (!e.isTrusted) {
      return;
    }
    siteMenu.px = e.clientX;
    siteMenu.py = e.clientY;
    if (e.clientX > 400) {
      return;
    }
    const wide = findSiteMenu(false);
    const strip = !wide && findSiteMenu(true);
    if (e.clientX < 120 && strip) {
      siteMenu.tap = performance.now();
    }
    // учитель сам нажал на верх меню, где кнопка «сложить»: пусть тоже не прыгает
    const box = wide || strip;
    if (box && dockedWidth > 0 && e.clientY < Math.max(0, box.getBoundingClientRect().top) + 60) {
      skipMenuAnimation(box);
    }
  },
  true,
);

const updateSiteMenuSoon = () =>
  [0, 150, 500].forEach(t =>
    setTimeout(() => {
      try {
        updateSiteMenu();
      } catch (e) {
        siteMenu.note = String(e.stack);
      }
    }, t),
  );

// ===== src/page/mesh-page/site-overlays.js =====
/**
 * Окна МЭШ поверх страницы: ужимаем, чтобы панель их не закрывала.
 */

// Окна МЭШ «поверх страницы» (урок, ДЗ) не знают про панель и уходят под неё: ужимаем их так же, как страницу
const squeezedElements = new Map();

/**
 * Общее правило для всего, что МЭШ показывает поверх страницы: окошко у клетки, окно по центру, боковая шторка,
 * всплывающее сообщение. Он ставит их по ширине всего экрана и не знает, что справа панель. Что заходит под неё,
 * сдвигаем влево целиком, а что не помещается — ещё и сужаем. Какое это окно, не разбираем: новые встанут сами.
 * Сдвиг каждый раз считаем заново: МЭШ двигает то же окошко к другой клетке, а окно растёт, пока загружается.
 */
const fittedOverlays = new Map(); // элемент → прежние { max-width, min-width }

const FIT_GAP = 8;

function resetFitted() {
  fittedOverlays.forEach((old, e) => {
    e.style.removeProperty("translate");
    Object.entries(old).forEach(([k, v]) => (v ? e.style.setProperty(k, v) : e.style.removeProperty(k)));
  });
  fittedOverlays.clear();
}

/** Самое внешнее, что торчит под панель внутри плавающего слоя. Сам слой во весь экран не в счёт. */
function overlayUnderPanel(under, lim) {
  let found = null;
  let floating = false;
  let top = null;
  for (let e = under; e && e !== document.body && e !== document.documentElement; e = e.parentElement) {
    if (e === ui.host) {
      return null;
    }
    const q = e.getBoundingClientRect();
    const isLayer = q.left <= 1 && q.right >= lim - 1;
    if (q.width > 0 && q.right > lim + 1 && !isLayer) {
      top = e;
    }
    if (/^(absolute|fixed)$/.test(getComputedStyle(e).position)) {
      floating = true;
      found = top;
    }
  }
  return floating ? found : null;
}

function fitOverlays() {
  resetFitted();
  if (!(dockedWidth > 0)) {
    return;
  }
  const lim = innerWidth - dockedWidth / zoomFactor;
  const found = new Set();
  for (let y = 0.02; y < 1; y += 0.06) {
    for (const x of [lim + 4, (lim + innerWidth) / 2, innerWidth - 24]) {
      for (const under of document.elementsFromPoint(x, innerHeight * y)) {
        const e = overlayUnderPanel(under, lim);
        e && found.add(e);
      }
    }
  }
  for (const e of found) {
    if ([...found].some(other => other !== e && other.contains(e))) {
      continue; // сдвинется вместе с окном
    }
    const old = {};
    if (e.getBoundingClientRect().width > lim - FIT_GAP * 2) {
      for (const [k, v] of [
        ["max-width", `${Math.floor(lim - FIT_GAP * 2)}px`],
        ["min-width", "0"],
      ]) {
        old[k] = e.style.getPropertyValue(k);
        e.style.setProperty(k, v, "important");
      }
    }
    fittedOverlays.set(e, old);
    // мелочи этого окна уже могли сдвинуть по одной: теперь они едут вместе с ним
    for (const [part, saved] of squeezedElements) {
      if (saved.translate && e.contains(part)) {
        part.style.removeProperty("translate");
        delete saved.translate;
      }
    }
    const q = e.getBoundingClientRect();
    const shift = Math.min(q.right - lim + FIT_GAP, Math.max(0, q.left - FIT_GAP));
    e.style.setProperty("translate", `${-Math.round(shift)}px 0`, "important");
  }
}

function squeezeOverlays(reset) {
  resetFitted();
  squeezeWindows(reset);
  fitOverlays();
  shiftWindowParts();
  shiftCloseButtons();
  fitHomeworkPage();
}

/** Правый край того, что видно: крестик бывает снаружи своей кнопки. */
const visibleRight = e =>
  Math.max(
    ...[e, ...e.querySelectorAll("*")]
      .map(x => x.getBoundingClientRect())
      .map(q => (q.width && q.height ? q.right : 0)),
  );

/** «Закрыть ✕» над окном урока МЭШ прижимает к краю экрана. Находим по надписи и двигаем вместе с крестиком. */
function shiftCloseButtons() {
  if (!(dockedWidth > 0)) {
    return;
  }
  const lim = innerWidth - dockedWidth / zoomFactor;
  const found = document.evaluate(
    "//*[text()[starts-with(normalize-space(.), 'Закрыть')]]",
    document.body,
    null,
    XPathResult.ORDERED_NODE_SNAPSHOT_TYPE,
    null,
  );
  const isSmall = e => {
    const q = e.getBoundingClientRect();
    return q.width < 320 && q.height < 90;
  };
  for (let k = 0; k < Math.min(found.snapshotLength, 20); k++) {
    let button = found.snapshotItem(k);
    const q = button.getBoundingClientRect();
    if (!q.width || q.left < lim - 260 || q.left > innerWidth) {
      continue;
    }
    while (button.parentElement && button.parentElement !== document.body && isSmall(button.parentElement)) {
      button = button.parentElement; // вся кнопка, вместе с крестиком рядом
    }
    const row = [button, ...(button.parentElement ? button.parentElement.children : [])].filter(
      x => x !== ui.host && isSmall(x) && Math.abs(x.getBoundingClientRect().top - q.top) < 40,
    );
    const over = Math.max(...row.map(visibleRight)) - (lim - FIT_GAP);
    if (over <= 0) {
      continue;
    }
    for (const e of new Set(row)) {
      const was = new DOMMatrixReadOnly(`translate(${e.style.translate || "0px"})`).m41;
      fittedOverlays.has(e) || fittedOverlays.set(e, {});
      e.style.setProperty("translate", `${Math.round(was - over)}px 0`, "important");
    }
  }
}

/** Поставить свойство, запомнив прежнее: squeezeWindows(true) вернёт его. */
function putStyle(e, k, v) {
  const m = squeezedElements.get(e) || {};
  if (!(k in m)) {
    m[k] = [e.style.getPropertyValue(k), e.style.getPropertyPriority(k)];
  }
  squeezedElements.set(e, m);
  e.style.setProperty(k, v, "important");
}

/** Большие окна поверх страницы. reset — вернуть прежние размеры и посчитать заново. */
function squeezeWindows(reset) {
  if (reset || !(dockedWidth > 0)) {
    for (const [e, m] of squeezedElements) {
      for (const [k, [v, i]] of Object.entries(m)) {
        v ? e.style.setProperty(k, v, i) : e.style.removeProperty(k);
      }
    }
    squeezedElements.clear();
  }
  if (!(dockedWidth > 0)) {
    return;
  }
  for (const e of squeezedElements.keys()) {
    if (!e.isConnected) {
      squeezedElements.delete(e);
    }
  }
  const off = dockedWidth / zoomFactor;
  const lim = innerWidth - off;
  for (let n = 0; n < 4; n++) {
    const under = new Set();
    for (const y of [0.08, 0.3, 0.5, 0.7, 0.92]) {
      for (const x of [lim + 6, lim + off / 2, innerWidth - 8]) {
        document.elementsFromPoint(x, innerHeight * y).forEach(e => under.add(e));
      }
    }
    let did = 0;
    for (const e of under) {
      if (e === ui.host || e === document.body || e === document.documentElement || !e.style) {
        continue;
      }
      const q = e.getBoundingClientRect();
      const pos = getComputedStyle(e).position;
      const out = pos === "fixed" || (pos === "absolute" && (!e.offsetParent || e.offsetParent === document.body));
      const isBar = pos === "fixed" && q.left <= 1 && q.right >= innerWidth - 1; // полоса через весь экран
      const fits = q.left > 8 && q.width <= lim - FIT_GAP * 2; // хватит сдвинуть, см. fitOverlays
      if (q.right <= lim + 1 || (q.height < innerHeight * 0.5 && !isBar) || fits) {
        continue;
      }
      const m = squeezedElements.get(e) || {};
      if (out && !("right" in m)) {
        putStyle(e, "right", off + "px");
        if (q.left < lim - 200) {
          putStyle(e, "max-width", lim - Math.max(0, q.left) + "px");
        }
        did++;
      } else if (
        !out &&
        q.width >= lim - 1 &&
        !("max-width" in m) &&
        [...squeezedElements.keys()].some(p => p !== e && p.contains(e))
      ) {
        putStyle(e, "max-width", "100%");
        putStyle(e, "min-width", "0");
        did++;
      }
    }
    if (!did) {
      break;
    }
  }
}

/** Мелочи больших окон, которые МЭШ ставит по ширине экрана («Закрыть ✕»), сдвигаем влево вместе с соседями. */
function shiftWindowParts() {
  if (!(dockedWidth > 0)) {
    return;
  }
  const lim = innerWidth - dockedWidth / zoomFactor;
  const inFitted = e => [...fittedOverlays.keys()].some(x => x.contains(e));
  const small = new Set();
  for (const [w] of [...squeezedElements]) {
    if (getComputedStyle(w).position !== "fixed") {
      continue;
    }
    const root = w.parentElement && w.parentElement !== document.body ? w.parentElement : w;
    const all = root.getElementsByTagName("*");
    if (all.length > 4000) {
      continue;
    }
    for (const e of all) {
      if (!e.style || e === ui.host || squeezedElements.has(e) || inFitted(e)) {
        continue;
      }
      const q = e.getBoundingClientRect();
      const top = q.top < 70 && q.left > lim - 220 && (w.contains(e) || /^\s*закрыть/i.test(e.textContent || "")); // верхний угол окна: там «Закрыть», ему нужен запас
      if (
        q.right <= lim + (top ? -8 : 1) ||
        !q.width ||
        !q.height ||
        q.width > 320 ||
        q.height > 90 ||
        q.left >= innerWidth
      ) {
        continue;
      }
      let a = e.parentElement;
      let bad = false;
      while (a && a !== document.body) {
        if (small.has(a) || (!top && a !== w && /auto|scroll|hidden|clip/.test(getComputedStyle(a).overflowX))) {
          bad = true;
          break;
        }
        a = a.parentElement;
      }
      if (!bad) {
        small.add(e);
      }
    }
  }
  const fam = new Map();
  for (const e of small) {
    fam.set(e.parentElement, Math.max(fam.get(e.parentElement) || 0, e.getBoundingClientRect().right));
  }
  for (const e of small) {
    putStyle(e, "translate", `${Math.round(lim - 14 - fam.get(e.parentElement))}px 0`);
  }
}

let overlaysTimer = null;

const squeezeOverlaysSoon = () => {
  if (!(dockedWidth > 0) || overlaysTimer) {
    return;
  }
  overlaysTimer = setTimeout(() => {
    overlaysTimer = null;
    squeezeOverlays();
    setTimeout(() => squeezeOverlays(), 500);
  }, 60);
};

// ===== src/page/mesh-page/fit-homework-page.js =====
/**
 * Страница «Проверка задания» в МЭШ: её таблица шире места слева от панели, и фамилии уезжают за край.
 * Уменьшаем содержимое ровно настолько, чтобы таблица встала целиком. На журнал правило не действует: там прокрутка нужна.
 */

const SMALLEST_FIT = 0.6;
let fittedPage = null; // { box, kids: [элемент, прежний zoom], width }

function releaseHomeworkPage() {
  if (fittedPage) {
    fittedPage.kids.forEach(([e, old]) => (old ? e.style.setProperty("zoom", old) : e.style.removeProperty("zoom")));
  }
  fittedPage = null;
}

/** Внешняя область с прокруткой вбок. */
function sidewaysScroller() {
  const isIt = e =>
    e.scrollWidth > e.clientWidth + 4 &&
    e.clientHeight > innerHeight * 0.3 &&
    e.clientWidth > innerWidth * 0.3 &&
    /auto|scroll/.test(getComputedStyle(e).overflowX);
  return [...document.body.querySelectorAll("main, section, div")].slice(0, 4000).find(isIt);
}

function fitHomeworkPage() {
  if (!(dockedWidth > 0) || !/\/home-?(works?|tasks?)\b/i.test(location.pathname)) {
    return releaseHomeworkPage();
  }
  if (fittedPage) {
    const { box, width, kids } = fittedPage;
    const isSame = box.isConnected && box.clientWidth === width && kids.every(([e]) => e.isConnected);
    if (isSame && box.scrollWidth <= box.clientWidth + 4) {
      return;
    }
    releaseHomeworkPage();
  }
  const box = sidewaysScroller();
  if (!box) {
    return;
  }
  const kids = [...box.children].filter(e => e.style).map(e => [e, e.style.getPropertyValue("zoom")]);
  fittedPage = { box, kids, width: box.clientWidth };
  let zoom = 1;
  for (let n = 0; n < 4 && box.scrollWidth > box.clientWidth + 1 && zoom > SMALLEST_FIT; n++) {
    zoom = Math.max(SMALLEST_FIT, Math.floor(((zoom * box.clientWidth) / box.scrollWidth) * 200) / 200);
    kids.forEach(([e]) => e.style.setProperty("zoom", String(zoom)));
  }
}

// ===== src/page/panel/styles.js =====
/**
 * Стили панели. Сами правила в panel.css, сборка вставляет их сюда.
 */

const PANEL_CSS = `:host {
  all: initial;
}
* {
  box-sizing: border-box;
  font:
    14px/1.4 "Segoe UI",
    system-ui,
    sans-serif;
}
.tab {
  position: fixed;
  right: 4px;
  bottom: 110px;
  touch-action: none;
  z-index: 2147483646;
  background: none;
  border: 0;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.pill {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 9px;
  width: 44px;
  box-sizing: border-box;
  padding: 9px 0 14px;
  border-radius: 12px;
  background: #1d4ed8;
  color: #fff;
  font-weight: 600;
  font-size: 15px;
  line-height: 20px;
  box-shadow: 0 4px 14px #1b233333;
  transition:
    background 0.15s,
    transform 0.15s;
}
.pill .nm {
  writing-mode: vertical-rl;
  white-space: nowrap;
  font-size: 15px;
  line-height: 20px;
  font-weight: 600;
  letter-spacing: 0.3px;
}
.pill .bdg {
  background: #fff;
  color: #92400e;
  border-radius: 8px;
  padding: 0 4px;
  font-size: 11.5px;
  line-height: 17px;
  font-weight: 700;
  max-width: 40px;
  box-sizing: border-box;
  text-align: center;
}
.face {
  display: block;
  flex: none;
}
.tab:hover .pill {
  background: #1e40af;
  transform: translateX(-2px);
}
.tab:focus-visible {
  outline: none;
}
.tab:focus-visible .pill {
  outline: 3px solid #1b2333;
  outline-offset: 2px;
}
.hwr {
  min-height: 26px;
  font-size: 13px;
}
.hwr button {
  padding: 3px 10px;
  font-size: 13px;
}
.tm {
  width: 96px !important;
  flex: none;
}
.aut {
  color: #1d4ed8;
}
.dim {
  opacity: 0.5;
  transition: opacity 0.1s 0.12s;
}
.days {
  display: flex;
  gap: 5px;
  align-items: center;
}
.days button {
  flex: 1;
  min-width: 0;
  padding: 4px 2px;
  font-size: 12.5px;
  white-space: nowrap;
  text-align: center;
}
.days button.arr {
  flex: none;
  width: 26px;
}
.days button.sel {
  font-weight: 600;
  background: #eaf0ff;
  border-color: #1d4ed8;
  color: #1d4ed8;
}
.st.all .mode {
  box-sizing: border-box;
  width: 92px;
  min-width: 0;
  flex: 0 1 92px;
  justify-content: center;
  text-align: center;
  padding: 0 2px;
  height: 30px;
  font-size: 13px;
  white-space: nowrap;
}
.st.all .mode.pointMode {
  background: #6d28d9;
  border-color: #6d28d9;
  color: #fff;
  font-weight: 600;
}
.st.all .mode.postponeMode {
  background: #1d4ed8;
  border-color: #1d4ed8;
  color: #fff;
  font-weight: 600;
}
.dc {
  border: 1px solid #cfd6e4;
  border-left: 4px solid #1d4ed8;
  border-radius: 8px;
  overflow: hidden;
}
.dc.sub {
  border-left-color: #94a3b8;
}
.dc.given {
  background: #f7f9fc;
}
.dc.given .dr b {
  color: #5a6478;
}
.dc.empty {
  border-color: #d9a05b;
}
.dc.empty .dn {
  color: #8a4b06;
  font-weight: 600;
}
.dr {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 7px;
  border: 0;
  border-radius: 0;
  padding: 7px 10px;
  text-align: left;
  white-space: nowrap;
}
.dr b {
  font-weight: 600;
}
.dr .one {
  flex: 1;
}
.dn {
  font-size: 13px;
}
.dc .hwr {
  padding: 0 10px 7px;
}
.dc .card {
  border: 0;
  border-top: 1px solid #e4e8f0;
  border-radius: 0;
}
.top {
  position: relative;
}
.top > .cal {
  position: absolute;
  left: 0;
  right: 0;
  top: 40px;
  z-index: 6;
  background: #fff;
  box-shadow: 0 10px 30px #1b233333;
}
.itg {
  font-weight: 600;
  min-width: 26px;
  text-align: center;
  border: 1px solid #9bd0ab;
  background: #eef8f0;
  color: #14532d;
  border-radius: 6px;
  margin-right: 4px;
}
.itg.bad {
  border-color: #d9a05b;
  background: #fff4dc;
  color: #8a4b06;
}
.itw {
  color: #8a4b06 !important;
}
.udc {
  border-color: #1d4ed8;
  background: #f5f8ff;
}
.udc .st .dd {
  width: 158px !important;
  height: 28px;
  flex: none;
  padding: 4px 6px;
  font-size: 13px;
}
.udc .udon {
  background: #1d4ed8;
  border-color: #1d4ed8;
  color: #fff;
}
.udq {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}
.udq span {
  flex: 1;
}
.udq .dd {
  width: 150px;
  flex: none;
  padding: 4px 6px;
}
.st button:disabled {
  opacity: 0.45;
}
.warnb {
  border-color: #b91c1c !important;
  color: #b91c1c;
}
.spare {
  width: 100%;
  box-sizing: border-box;
  font: inherit;
  padding: 8px 9px;
  border: 1px solid #cfd6e4;
  border-radius: 8px;
}
.tab.due .pill {
  background: #b45309;
}
.tab.due:hover .pill {
  background: #92400e;
}
.box.side {
  right: 0;
  top: 0;
  max-height: none;
  max-width: none;
  border-width: 0 0 0 1px;
  border-radius: 0;
  box-shadow: none;
}
.box.side .bd {
  flex: 1;
}
.grip {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 7px;
  cursor: ew-resize;
  touch-action: none;
}
.grip:hover {
  background: #1d4ed833;
}
.hd {
  cursor: move;
  user-select: none;
}
.hd button {
  cursor: pointer;
}
.box {
  position: fixed;
  right: 12px;
  top: 72px;
  max-height: calc(100vh - 84px);
  width: 404px;
  z-index: 2147483647;
  background: #fff;
  color: #1b2333;
  border: 1px solid #cfd6e4;
  border-radius: 12px;
  box-shadow: 0 12px 40px #1b233340;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.hd {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 3px 12px;
  border-bottom: 1px solid #e4e8f0;
}
.hd b {
  font-size: 15px;
  font-weight: 600;
}
.bd {
  padding: 8px 12px;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}
button {
  cursor: pointer;
  border: 1px solid #cfd6e4;
  background: #fff;
  color: #1b2333;
  border-radius: 8px;
  padding: 7px 11px;
}
button:hover {
  background: #f1f4fa;
}
button:disabled {
  opacity: 0.45;
  cursor: default;
}
button:focus-visible,
.ddi:focus-visible,
textarea:focus-visible {
  outline: 2px solid #1d4ed8;
  outline-offset: 1px;
}
.go {
  background: #1d4ed8;
  border-color: #1d4ed8;
  color: #fff;
  font-weight: 600;
}
.go:hover {
  background: #1e40af;
}
.on {
  background: #b91c1c;
  border-color: #b91c1c;
  color: #fff;
}
.x {
  border: 0;
  padding: 4px 9px;
  font-size: 17px;
  line-height: 1;
}
textarea {
  width: 100%;
  border: 1px solid #cfd6e4;
  border-radius: 8px;
  padding: 8px;
  background: #fff;
  color: #1b2333;
}
textarea {
  resize: none;
  height: 58px;
}
.row {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}
.msg {
  white-space: pre-wrap;
  padding: 9px 11px;
  border-radius: 8px;
  background: #e8f3ec;
  color: #14532d;
}
.msg.warn {
  background: #fff4dc;
  color: #6b4300;
}
.msg.bad {
  background: #fdecec;
  color: #8a1c1c;
}
.card {
  border: 1px solid #cfd6e4;
  border-radius: 8px;
  padding: 11px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.card.due {
  border-color: #d9a05b;
  background: #fff8ee;
}
.ln {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  align-items: center;
}
.g {
  font-weight: 700;
  font-size: 17px;
  min-width: 24px;
  text-align: right;
  white-space: nowrap;
}
.g.cut {
  color: #b91c1c;
  font-size: 15px;
}
.s {
  color: #5a6478;
  font-size: 13px;
}
.st {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 1px 0;
  border-bottom: 1px solid #eef1f7;
}
.st span {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.cols {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.cols button {
  padding: 5px 10px;
  border-radius: 12px;
}
.cols button {
  font-size: 12.5px;
  padding: 3px 8px;
}

.cols .sel,
.again.sel {
  background: #1d4ed8;
  border-color: #1d4ed8;
  color: #fff;
}
.again {
  white-space: nowrap;
}
.st i {
  font-style: normal;
  color: #6b7488;
  margin-right: 4px;
  white-space: nowrap;
}
.bd,
.ft .msg,
pre,
textarea {
  scrollbar-width: none;
}
.bd::-webkit-scrollbar,
.ft .msg::-webkit-scrollbar,
pre::-webkit-scrollbar,
textarea::-webkit-scrollbar {
  display: none;
}
.st.all {
  border-bottom: 2px solid #dbe2ee;
  padding-bottom: 4px;
  color: #5a6478;
}
.st.all span {
  text-align: right;
  padding-right: 4px;
}
.st.all .again {
  width: auto;
  padding: 0 10px;
}
.st .gap {
  width: 32px;
  flex: none;
}
.sm b {
  font-weight: 600;
}
.sm {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  gap: 1px;
}
.sm.empty {
  background: #fff4dc;
  border-color: #d9a05b;
}
.nav {
  display: flex;
  gap: 4px;
}

.nav .day {
  padding: 7px 9px;
  white-space: nowrap;
}
.nav .day[aria-expanded="true"] {
  border-color: #1d4ed8;
  color: #1d4ed8;
}
em {
  font-style: normal;
  font-size: 12.5px;
  font-weight: 600;
  color: #3f4a5e;
  background: #e8ecf3;
  border-radius: 6px;
  padding: 1px 7px;
  white-space: nowrap;
}
.subh {
  color: #3f4a5e;
}
.sm.sub {
  border-left: 4px solid #94a3b8;
}
.cal {
  border: 1px solid #cfd6e4;
  border-radius: 8px;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.calh,
.calf {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.calh button {
  width: 34px;
  padding: 5px 0;
}
.calg {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 3px;
}
.calg span {
  text-align: center;
  font-size: 12.5px;
  color: #6b7488;
}
.calg button {
  height: 38px;
  padding: 3px 0 0;
  border-color: transparent;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
}
.calg button.none {
  color: #8a93a6;
}
.calg button.now {
  border-color: #1d4ed8;
  font-weight: 700;
}
.calg button.sel {
  background: #1d4ed8;
  color: #fff;
}
.calg u {
  display: flex;
  gap: 3px;
  height: 6px;
  text-decoration: none;
}
.cal s {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  text-decoration: none;
}
.cal s.own {
  background: #1d4ed8;
}
.cal s.sb {
  background: #94a3b8;
}
.calf .key {
  display: inline-block;
  margin-right: 9px;
  white-space: nowrap;
}
.calg button.off:not(.sel) {
  background: #f5f7fa;
}
/* пустая точка: урок твой, но тебя на нём не было */
.cal s.gv {
  box-sizing: border-box;
  width: 7px;
  height: 7px;
  border: 1.5px solid #64748b;
}
.calg .sel s {
  background: #fff;
}
.calg .sel s.gv {
  background: none;
  border-color: #fff;
}
.calf button {
  padding: 5px 11px;
}
.les {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px !important;
  white-space: nowrap;
}
.les b {
  font-weight: 600;
}
.les {
  overflow: hidden;
}
.les b,
.les span:not(.one),
.les em {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
}
.range {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
}
.range span {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
}
.range .date {
  flex: none;
  width: 94px;
  padding: 6px 4px;
  justify-content: center;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.range .date.blank {
  color: #5a6478;
}
.dcal {
  padding: 10px;
}
.dcal .calh {
  margin-bottom: 8px;
}
.dcal .calg button {
  height: 32px;
  padding: 0;
  justify-content: center;
}
.range .gear {
  padding: 4px 6px;
}
.calg button.free {
  background: #e7f5ec;
}
.calg button.part {
  background: linear-gradient(135deg, #e7f5ec 50%, transparent 50%);
}
.chips button {
  padding: 5px 10px;
}
.chips .udon {
  background: #1d4ed8;
  border-color: #1d4ed8;
  color: #fff;
}
.dc > .why {
  padding: 0 10px 7px;
}
.calg button.part.sel,
.calg button.free.sel {
  background: #1d4ed8;
}
.cal s.fr {
  background: #a9d8b8;
}
.les span {
  color: #5a6478;
}
.les .one {
  font-size: 13px;
  flex: 1;
}
.les.sub {
  border-left: 4px solid #94a3b8;
}
.cols .plus {
  min-width: 34px;
  text-align: center;
}
.cnt {
  font-size: 12.5px;
  font-weight: 600;
  color: #3f4a5e;
  background: #eef1f7;
  border-radius: 8px;
  padding: 1px 6px;
  white-space: nowrap;
  margin-right: 4px;
}
.cnt.low {
  color: #b91c1c;
  background: #fdecec;
}
.cnt.fin {
  color: #6b3a00;
  background: #fdeccb;
}
/* пунктир — «ещё не окончательно»: отложенная, точка, предложенный итог. Сплошной край — уже стоит в МЭШ */
.st button.kept {
  background: #dbe6fe;
  border: 2px dashed #1d4ed8;
  color: #1e3a8a;
}
.st button.kept.sel {
  background: #e3f4e9;
  border: 2px dashed #1d4ed8;
  color: #14532d;
}
.st button.mini {
  width: auto;
  height: 26px;
  padding: 0 8px;
  font-size: 12.5px;
}
.tiny {
  border: 1px solid #cfd6e4;
  border-radius: 6px;
  padding: 4px 6px;
  text-align: center;
  color: #1b2333;
  background: #fff;
}
.cal .cols {
  margin-top: 5px;
}
.scene {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 6px;
  padding: 10px 12px 14px;
}
.scene b {
  font-size: 15px;
  font-weight: 600;
}
.scene .s {
  max-width: 290px;
}
.scene .go {
  margin-top: 8px;
}
.buddy {
  width: 286px;
  max-width: 100%;
  height: 187px;
  display: block;
}
.buddy .bob {
  transform-origin: 100px 128px;
  animation: bob 1.6s ease-in-out infinite;
}
.buddy.sleep .bob {
  animation: nap 3.4s ease-in-out infinite;
}
.buddy.rest .bob,
.buddy.oops .bob {
  animation: nap 3s ease-in-out infinite;
}
.buddy.work .tick {
  stroke-dasharray: 14;
  animation: tick 2.4s linear infinite;
}
.buddy.work .t1 {
  animation-delay: 0.45s;
}
.buddy.work .t2 {
  animation-delay: 0.9s;
}
.buddy.work .pen {
  transform-origin: 142px 86px;
  animation: pen 0.8s ease-in-out infinite;
}
.buddy .eye {
  transform-box: fill-box;
  transform-origin: center;
  animation: blink 4s infinite;
}
.buddy .zz {
  animation: zz 3.4s ease-in-out infinite;
}
.buddy .z1 {
  animation-delay: 0.5s;
}
.buddy .z2 {
  animation-delay: 1s;
}
.buddy .twinkle {
  animation: twinkle 2.4s ease-in-out infinite;
}
.buddy .drift {
  animation: drift 4s ease-in-out infinite;
}
.buddy .sway {
  transform-origin: 45px 104px;
  animation: sway 4.5s ease-in-out infinite;
}
.buddy .wave {
  transform-origin: 142px 86px;
  animation: pen 1.4s ease-in-out infinite;
}
.buddy .d1 {
  animation-delay: -1.3s;
}
.buddy .d2 {
  animation-delay: -2.6s;
}
.buddy .steam {
  animation: steam 2.6s ease-in-out infinite;
}
@keyframes bob {
  50% {
    transform: translateY(-3px) rotate(1.5deg);
  }
}
@keyframes nap {
  50% {
    transform: scaleY(0.975);
  }
}
@keyframes tick {
  0% {
    stroke-dashoffset: 14;
  }
  18%,
  80% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
  92%,
  100% {
    stroke-dashoffset: 0;
    opacity: 0;
  }
}
@keyframes pen {
  50% {
    transform: rotate(-9deg);
  }
}
@keyframes blink {
  0%,
  94%,
  100% {
    transform: scaleY(1);
  }
  97% {
    transform: scaleY(0.1);
  }
}
@keyframes zz {
  0% {
    opacity: 0;
    transform: translateY(5px);
  }
  40%,
  70% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translateY(-7px);
  }
}
@keyframes twinkle {
  50% {
    opacity: 0.45;
  }
}
@keyframes drift {
  50% {
    transform: translate(3px, 6px);
  }
}
@keyframes sway {
  50% {
    transform: rotate(3deg);
  }
}
@keyframes steam {
  0%,
  100% {
    opacity: 0.35;
    transform: translateY(2px);
  }
  50% {
    opacity: 1;
    transform: translateY(-2px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .slide.fresh,
  .buddy * {
    animation: none !important;
  }
}
.tabs {
  display: flex;
  border-bottom: 1px solid #e4e8f0;
  padding: 0 8px;
}
.tabs button {
  flex: 1 1 auto;
  border: 0;
  border-bottom: 3px solid transparent;
  border-radius: 0;
  padding: 6px 4px 5px;
  color: #5a6478;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.tabs .sel {
  color: #1d4ed8;
  border-bottom-color: #1d4ed8;
  font-weight: 600;
}
.tabs i {
  font-style: normal;
  font-size: 11.5px;
  font-weight: 700;
  color: #1e3a8a;
  background: #c9d8fb; /* как заливка иконок в шапке */
  /* высоту задаёт сама цифра: text-box убирает запас шрифта сверху и снизу, поля вокруг неё равные */
  display: inline-block;
  box-sizing: border-box;
  min-width: 18px;
  border-radius: 9px;
  padding: 5px;
  margin-left: 5px;
  line-height: 1;
  text-align: center;
  text-box: trim-both cap alphabetic;
}
@supports not (text-box: trim-both cap alphabetic) {
  .tabs i {
    padding: 3px 5px;
  }
}
.onn {
  color: #1d4ed8 !important;
  font-weight: 600;
}
.gear {
  border: 0;
  color: #5a6478;
  padding: 5px 8px;
}
.hd .row {
  gap: 2px;
}
.h2 {
  font-weight: 600;
  margin-top: 4px;
}
.seg {
  display: flex;
}
.seg button {
  flex: 1;
  border-radius: 0;
  padding: 6px 4px;
  font-size: 13px;
  margin-left: -1px;
  white-space: nowrap;
}
.seg button:first-child {
  border-radius: 8px 0 0 8px;
  margin: 0;
}
.seg button:last-child {
  border-radius: 0 8px 8px 0;
}
.seg .sel {
  background: #1d4ed8;
  border-color: #1d4ed8;
  color: #fff;
}
.seg .sel.keep {
  background: #b45309;
  border-color: #b45309;
}
.seg .sel.add {
  background: #0f766e;
  border-color: #0f766e;
}
.note {
  margin-top: 5px;
}
.st.all span {
  text-align: left;
}
.lh {
  gap: 8px;
  flex-wrap: nowrap;
  width: 100%;
}
.lh small {
  margin-left: auto;
  color: #1d4ed8;
  font-size: 12.5px;
  white-space: nowrap;
}
.one {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  max-width: 100%;
}
.lh b {
  white-space: nowrap;
  flex: none;
}
.lh em {
  flex: none;
}
.lh button {
  flex: none;
}
.lh .s:not(.one) {
  flex: none;
}
.grp .lh b,
.card .lh b:not(.yes) {
  min-width: 40px;
}
.yes {
  color: #15803d;
}
.card.ok {
  padding: 6px 11px;
}
.card.ok button {
  padding: 4px 9px;
  font-size: 13px;
}
.apart {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.apart button {
  padding: 5px 9px;
  font-size: 13px;
}
.card.ok {
  background: #f0f8f3;
  border-color: #bfe0cb;
}
.hwt {
  height: auto;
  min-height: 52px;
}
.chk {
  flex-wrap: nowrap;
  align-items: flex-start;
}
.chk span {
  flex: 1;
}
.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  padding-top: 8px;
}
.legend span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.lg {
  border: 2px solid #b91c1c;
  color: #b91c1c;
  border-radius: 6px;
  padding: 0 5px;
  font-size: 12.5px;
}
.lg.k {
  background: #dbe6fe;
  border: 2px dashed #1d4ed8;
  color: #1e3a8a;
}
.un {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.grp {
  padding: 0;
  gap: 0;
}
.grp > div {
  padding: 0 11px 11px;
}
.gh {
  border: 0;
  background: none;
  width: 100%;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 9px 11px;
  border-radius: 8px;
}
.grp.lack {
  border-left: 4px solid #d9a05b;
}
.stick {
  position: sticky;
  top: -8px;
  z-index: 2;
  background: #fff;
  margin: -4px -12px -6px;
  padding: 4px 12px 0;
}
.st small {
  width: 18px;
  color: #6b7488;
  font-size: 12.5px;
  text-align: right;
  margin-right: 4px;
  flex: none;
}
.st .off {
  color: #6b7488;
}
.st:not(.all):hover {
  background: #f1f5fd;
}
.nav input {
  flex: 1;
  min-width: 0;
  border: 1px solid #cfd6e4;
  border-radius: 8px;
  padding: 6px 8px;
  background: #fff;
  color: #1b2333;
  color-scheme: light;
}
.nav button {
  min-width: 32px;
  padding: 7px 4px;
}
.nav .days {
  flex: 1;
  min-width: 0;
  gap: 4px;
}
/* ширина по надписи: «сегодня» и день недели у открытого дня длиннее остальных */
.nav .days button {
  flex: 1 1 auto;
  min-width: 0;
  padding: 7px 1px;
  font-size: 12px;
}
.nav .days button.arr {
  flex: none;
  width: 26px;
  min-width: 26px;
}
.set {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.st button.ab.sel {
  background: #b91c1c;
  color: #fff;
  border-color: #b91c1c;
}
.st button.ab.sel.up {
  background: #fff;
  border: 2px solid #b91c1c;
  color: #b91c1c;
}
.st button.wait {
  background: #fde9b8;
  border-color: #d9a05b;
  color: #6b4300;
}
.st button {
  width: 31px;
  height: 29px;
  padding: 0;
  border-color: #e1e6f0;
}
/* стоит в МЭШ — светлый зелёный на всех экранах. Синий значит «выбрано» и «можно нажать» */
.st button.sel,
.st .dgv.stands,
.dd.fin.stands,
.vmarks button.sel {
  background: #e3f4e9;
  border: 1.5px solid #15803d;
  color: #14532d;
  font-weight: 700;
}
input[type="checkbox"] {
  width: 18px;
  height: 18px;
  margin: 0;
}
label.row {
  flex-wrap: nowrap;
}
.cmd {
  display: flex;
  gap: 8px;
}
.cmd textarea {
  flex: 1;
  height: 40px;
  line-height: 1.35;
}
.cmd button {
  width: 44px;
  padding: 0;
  font-size: 17px;
}
.link {
  border: 0;
  padding: 4px 0;
  color: #1d4ed8;
  background: none;
}
.link:hover {
  background: none;
  text-decoration: underline;
}
[hidden] {
  display: none !important;
}
pre {
  white-space: pre-wrap;
  word-break: break-all;
  font:
    12px/1.4 Consolas,
    monospace;
  max-height: 180px;
  overflow: auto;
  background: #f6f8fc;
  padding: 8px;
  border-radius: 8px;
  margin: 0;
}
.dd {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  min-width: 0;
  padding: 7px 9px;
  text-align: left;
  background: #fff;
}
.dd > span {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dd > small {
  flex: none;
  color: inherit;
  opacity: 0.7;
}
.dd[aria-expanded="true"] {
  border-color: #1d4ed8;
}
.ddl {
  position: absolute;
  z-index: 8;
  box-sizing: border-box;
  overflow: auto;
  padding: 4px;
  background: #fff;
  color: #1b2333;
  border: 1px solid #cfd6e4;
  border-radius: 8px;
  box-shadow: 0 10px 30px #1b233333;
}
.ddi {
  padding: 7px 9px;
  border-radius: 6px;
  cursor: pointer;
  line-height: 1.3;
}
.ddi:hover,
.ddi:focus {
  background: #f1f4fa;
}
.ddl.tiles {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 4px 0;
  padding: 5px 3px;
}
.tiles .ddi {
  margin: 0 2px;
  padding: 4px 0;
  text-align: center;
  font-size: 13px;
  border: 1px solid #cfd6e4;
}
.tiles .ddi.cur {
  border-color: #1d4ed8;
}
.ddi.cur {
  background: #eaf0ff;
  color: #1d4ed8;
}
.uded {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin: 6px 0 10px;
  padding: 10px;
  background: #fff;
  border: 1px solid #cfd6e4;
  border-radius: 8px;
}
.uded .udq b {
  flex: 1;
}
.scene .row > button {
  margin-top: 0;
}
/* «Точка» включена: у цифры только сама точка. Красить все кнопки нельзя: среди них теряются стоящие точки */
.st button.dot em {
  all: unset;
  font-weight: 700;
  color: #7c3aed;
}
/* «Сдал на…»: одна строка, видно, с кем сейчас работаем */
.st.closing button.dot {
  background: #f6f3fe;
  border: 1px solid #b9a5f0;
  color: #4c1d95;
  font-weight: 600;
}
.cnt.dot {
  background: #ede9fe;
  color: #5b21b6;
}
.st i.soon {
  color: #b45309;
  font-weight: 600;
}
.row > .dd.date {
  flex: none;
  width: 104px;
  justify-content: center;
}
.ftb button:not(.un) {
  flex: none;
}
.st button.cnt.dot {
  width: auto;
  height: 24px;
  padding: 0 6px;
  border-width: 1px;
  font-size: 12.5px;
}
.st.closing {
  background: #f5f3ff;
}
.st button.hold {
  background: linear-gradient(#8fd3a8, #8fd3a8) left / 0 100% no-repeat #e3f4e9;
  animation: hold var(--hold) linear forwards;
}
@keyframes hold {
  to {
    background-size: 100% 100%;
  }
}
.msg.sum {
  display: flex;
  flex-direction: column;
  gap: 4px;
  white-space: normal;
}
.st button.cnt:not(.dot) {
  width: auto;
  height: 21px;
  padding: 0 6px;
  border: 0;
  font-weight: 600;
}
.st button.cnt:not(.dot):hover {
  text-decoration: underline;
}
.nav .hwb {
  flex: none;
  padding: 7px 9px;
  white-space: nowrap;
}
.nav .hwb.ok {
  color: #15803d;
}
.nav .hwb[aria-expanded="true"] {
  border-color: #1d4ed8;
}
.tabs i.hot {
  color: #fff;
  background: #b91c1c;
}
.sec {
  border: 1px solid #d5dbe8;
  border-radius: 8px;
}
.sech {
  display: flex;
  width: 100%;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border: 0;
  text-align: left;
}
.sech b {
  flex: none;
  font-weight: 600;
}
.sech .one {
  flex: 1;
  text-align: right;
}
.sech small {
  margin-left: auto;
  color: #5a6478;
}
.secb {
  padding: 8px 12px 12px;
}
.tm.wide {
  width: 118px !important;
}
.st i.vis {
  min-width: 26px;
  text-align: right;
}
.st.all .noh {
  width: 31px;
  margin: 0;
  flex: none;
  padding: 0;
  text-align: center;
  font-size: 11.5px;
  font-style: normal;
}
.how {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 7px;
  line-height: 1.45;
}
.how b {
  font-weight: 600;
}
a.guide {
  display: block;
  padding: 9px 12px;
  border: 1px solid #cbd3e1;
  border-radius: 8px;
  color: #1d4ed8;
  text-align: center;
  text-decoration: none;
}
a.guide:hover {
  background: #eef2fc;
}
a.guide:focus-visible,
a.link:focus-visible {
  outline: 2px solid #1d4ed8;
  outline-offset: 2px;
}
a.link {
  text-decoration: none;
}
.legend .oth {
  color: #5a6478;
  font-weight: 600;
}
.hd .row {
  flex-wrap: nowrap;
}
.hd .row button {
  white-space: nowrap;
  padding-left: 6px;
  padding-right: 6px;
}
.ft {
  position: relative;
  flex: none;
  box-sizing: border-box;
  height: 40px;
  padding: 0 12px;
  border-top: 1px solid #e4e8f0;
  background: #f7f9fc;
  display: flex;
  align-items: center;
  gap: 8px;
}
.ft[hidden] {
  display: none;
}
.ft.bare {
  height: 0;
  border: 0;
}
.say {
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 13px;
  color: #5a6478;
}
.say.ok {
  color: #14532d;
}
.say.tip {
  color: #1b2333;
}
.ftb {
  display: flex;
  flex: none;
  min-width: 0;
  max-width: 65%;
  gap: 4px;
}
.ftb button {
  border: 0;
  background: none;
  padding: 5px 6px;
  font-size: 13px;
  white-space: nowrap;
  color: #1d4ed8;
}
.ftb .un {
  min-width: 24px;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ftb .link,
.ftb .un.short,
.ftb .again {
  flex: none;
}
.ftb .again {
  font-size: 15px;
  line-height: 1;
}
.ft .bub {
  position: absolute;
  left: 8px;
  right: 8px;
  bottom: calc(100% + 6px);
  z-index: 5;
  max-height: 240px;
  overflow: auto;
  box-shadow: 0 6px 24px #1b233333;
}
/* под последней строкой остаётся место, чтобы её можно было вытащить из-под сообщения; список не сдвигается */
.box:has(.ft .bub) .bd::after {
  content: "";
  flex: none;
  height: 130px;
}
.bubt {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}
.bubt span {
  flex: 1;
}
.bubt .x {
  flex: none;
  width: 28px;
  height: 28px;
  margin: -4px -4px 0 0;
  padding: 0;
  border: 0;
  background: none;
}
.bub .row {
  margin-top: 8px;
}
.les small {
  font-size: 17px;
  line-height: 1;
  color: #1d4ed8;
}
.les .date {
  color: #1d4ed8;
  font-weight: 600;
}
.dc.now {
  background: #f3f6ff;
}
.dr {
  background: none;
}
em.vn {
  color: #1d4ed8;
  background: #dfe8ff;
}
em.live {
  color: #1d4ed8;
  background: #dfe8ff;
}
.les .one {
  text-align: left;
}
.dd.tm.wide,
.tm.wide {
  width: auto;
  min-width: 160px;
  flex: none;
}
/* в одну строку: после выбора список учеников остаётся на месте */
.cols.ask {
  align-items: center;
  flex-wrap: nowrap;
}
.cols.ask button {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.cols.ask.hot {
  border-radius: 14px;
  background: #fff3e6;
  box-shadow:
    0 0 0 5px #fff3e6,
    0 0 0 6.5px #ea8a2f;
}
.cols.ask.hot > span {
  color: #9a3412;
}
.cols.ask .plus {
  flex: none;
}
.cols.ask span {
  flex: none;
  white-space: nowrap;
  font-size: 13px;
  font-weight: 600;
}
.gh .lh b,
.dr > .s:last-child {
  font-weight: 600;
}
.dr > .s:last-child {
  color: #1d4ed8;
}
/* с ДЗ всё решено: кнопка тихая, заметной остаётся только у незаданных */
.dc .hwr .link {
  padding: 3px 0;
}
.lgrp {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
/* рамка внутри рамки не нужна: хватает линии сверху */
.card .card {
  border: 0;
  border-top: 1px solid #e4e8f0;
  border-radius: 0;
  padding: 9px 0 0;
  background: none;
}
.itg.blank {
  visibility: hidden;
}
.nav .les + button {
  padding: 7px 10px;
}
/* Ровные столбцы: строки берут ширину столбцов у всей таблицы */
.tbl {
  display: grid;
  column-gap: 8px;
}
.tbl > .st,
.tbl > .th {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: subgrid;
  gap: 0 8px;
  align-items: center;
}
.tbl > .st {
  min-height: 30px;
  padding: 3px 0;
  border-bottom: 1px solid #e4e8f0;
}
.tbl > .th {
  padding: 0 0 3px;
  font-size: 12px;
  color: #6b7488;
}
.tbl > .under {
  grid-column: 1 / -1;
}
.td {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  min-width: 0;
}
.td.wide {
  justify-content: flex-start;
}
.td > * {
  margin: 0 !important;
}
.td:last-child {
  justify-content: center;
}
.tbl .cnt,
.tbl .itg {
  box-sizing: border-box;
  min-width: 26px;
  text-align: center;
}
.td:last-child > .cnt:only-child,
.udc .td:last-child > .mini {
  width: 100%;
}
/* в списке урока и в списке дня столбцы тоже стоят ровно */
.st > .cnt:not(.dot):not(.fin) {
  box-sizing: border-box;
  min-width: 36px;
  text-align: center;
}
.dr > b:first-child {
  min-width: 54px;
}
.dn.abs {
  min-width: 30px;
  text-align: right;
}
/* «Дела»: строка, а по нажатию на неё сбоку выезжают кнопки */
.deal {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 8px;
  padding: 4px 0;
  border-bottom: 1px solid #e4e8f0;
  overflow: hidden;
}
.deal > button {
  flex: none;
  padding: 5px 11px;
}
.dealt {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 3px 4px;
  cursor: default;
}
.dealt b {
  flex: none;
  min-width: 42px;
  font-weight: 600;
}
.dealt span {
  position: relative;
  flex: 1;
  min-width: 0;
}
.dealt small {
  display: block;
  font-size: 12.5px;
  color: #5a6478;
}
.slide {
  position: absolute;
  bottom: 0;
  left: 0;
  display: flex;
  gap: 14px;
  opacity: 0;
}
.deal .under {
  flex: 0 0 100%;
  padding: 4px 0;
}
.buddy .swing {
  transform-origin: 100px 40px;
  animation: hammock 4.5s ease-in-out infinite;
}
@keyframes hammock {
  0%,
  100% {
    transform: rotate(-2deg);
  }
  50% {
    transform: rotate(2deg);
  }
}
.itg.code {
  border-color: #e0b97c;
  background: #fdeccb;
  color: #6b3a00;
  padding: 0 4px;
}

/* список «название — поле» во вложенных экранах настроек */
.opts .opt {
  flex-wrap: nowrap;
  padding: 6px 2px;
  border-top: 1px solid #e3e8f2;
}
.opts .opt:first-child {
  border-top: 0;
}
.opts .opt span {
  flex: 1;
  min-width: 0;
}
.opts .opt small {
  display: block;
  color: #5a6478;
}
.opts .opt .tiny {
  flex: none;
  width: 48px;
}

/* иконки: обводка как у рук и ног Журнальчика, на синей кнопке белые */
.box {
  --icon: #1e3a8a;
  --icon-fill: #c9d8fb;
}
.box .sel:not(.sw .sel),
.box .go,
.box .udon,
.cmd button.on {
  --icon: #fff;
  --icon-fill: transparent;
}
.ic:not([width]) {
  width: 1.3em;
  height: 1.3em;
}
.ic {
  vertical-align: -0.3em;
  flex: none;
  fill: none;
  stroke: var(--icon);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ic .fill {
  fill: var(--icon-fill);
}
.ic[width] {
  vertical-align: middle;
}
.ic-warning {
  --icon: #b45309;
  --icon-fill: #fde9c4;
}
button:disabled .ic {
  opacity: 0.45;
}
.hd .gear {
  display: inline-flex;
  padding: 5px;
  border-radius: 8px;
}
.hd .gear.onn {
  background: #e3ebfd;
}

.gear.pen {
  display: inline-flex;
  padding: 4px;
  border-radius: 6px;
}
.gear.pen.onn {
  background: #e3ebfd;
}
/* вложенный экран занимает карточку целиком: отделять его сверху не от чего */
.card > .card:first-child {
  border-top: 0;
  padding-top: 0;
  margin-top: 0;
}

.ic-open {
  --icon: #8a97b1;
}
.les small,
.sech small,
.dd small {
  display: inline-flex;
  flex: none;
  font-size: 14px;
}
.gh .ic-open {
  margin-left: auto;
}

/* «✓» и «✕» — цветом текста, в котором стоят */
.sign > span {
  font-size: 0;
}
.ic-tick,
.ic-cross {
  --icon: currentColor;
}
.sign .ic {
  width: 1em;
  height: 1em;
  vertical-align: -0.13em;
}
input[type="checkbox"] {
  accent-color: #1d4ed8;
}

/* точка, которая стоит у ученика */
.st button.cnt.dot,
.lg.d {
  background: #ebe4fd;
  border: 2px dashed #7c3aed;
  color: #4c1d95;
}
.nav .hwb {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.nav .hwb .ic {
  width: 20px;
  height: 20px;
}
.nav .hwb.ok {
  --icon: #15603a;
  --icon-fill: #b9dfc6;
  background: #e7f5ec;
  border-color: #b9dfc6;
}

/* «всем» стоит ровно над столбцами отметок: на узкой панели сжимаются режимы, а не цифры */
.st.all button:not(.mode) {
  flex: none;
}

/* конец четверти: «Итоги» и «Умения» */
/* «уточняю…» ужимается, а минимум остаётся на месте */
.card .lh > .when {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.lh > b,
.lh > .tiny {
  flex: none;
}
.eye {
  flex: none;
  padding: 2px 4px;
  border: 0;
  background: none;
  line-height: 0;
}
.td.wide:has(.eye) {
  display: flex;
  align-items: center;
  gap: 2px;
}
.td.wide:has(.eye) > span {
  flex: 0 1 auto;
}
.movedl {
  padding: 0 0 6px 28px;
}
.otherp {
  display: flex;
  align-items: center;
  gap: 8px;
}
.otherp span {
  flex: 1;
}
.otherp button {
  flex: none;
  margin: 0;
}
.ends {
  display: flex;
  gap: 8px;
}
.ends + .card {
  border-top: 0;
  padding-top: 0;
}
.ends .end {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1px;
  padding: 6px 10px;
  text-align: left;
}
.ends .end b {
  font-weight: 600;
}
.ends .end > span {
  font-size: 12.5px;
  color: #5a6478;
}
.ends .end.on {
  color: #1b2333;
  background: #e3ebfd;
  border-color: #1d4ed8;
}
.ends .end.ok {
  background: #e7f5ec;
  border-color: #b9dfc6;
}
.ends .end.ok > span {
  color: #15603a;
}
.endlink {
  display: flex;
  align-items: center;
  width: 100%;
  text-align: left;
}
.endlink > span:first-child {
  flex: 1;
}
.endlink.ok {
  background: #e7f5ec;
  border-color: #b9dfc6;
  color: #15603a;
}
.bar {
  flex-wrap: nowrap;
}
.bar .go {
  flex: 1;
  min-width: 0;
}
.box .go.sure {
  background: #b45309;
  border-color: #b45309;
}
.dd.fin {
  width: 62px;
  height: 28px;
  padding: 0 4px 0 8px;
  gap: 0;
  font-size: 13px;
}
.dd.fin.offer,
.dd.fin.stands,
.dd.fin.bad {
  font-weight: 600;
}
.dd.fin.offer {
  background: #dbe6fe;
  border: 2px dashed #1d4ed8;
  color: #1e3a8a;
}
.dd.fin.bad {
  background: #fdf0d9;
  border-color: #d9a04a;
  color: #7a3f04;
}

/* Переключатель урока: «Отметки», «Проверить», «На 15 дек» */
.sw {
  display: flex;
  gap: 4px;
}
.sw button {
  display: inline-flex;
  flex: 1 1 0; /* ширина не зависит от надписи, иначе кнопки ездят при переключении и листании */
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-width: 0;
  padding: 5px 4px;
  overflow: hidden;
  white-space: nowrap;
}
.sw .ic {
  width: 19px;
  height: 19px;
}
.sw .sel {
  border-color: #1d4ed8;
  background: #eaf0ff;
  color: #1d4ed8;
  font-weight: 600;
}
.sw .pale:not(.sel) {
  color: #667085;
}
.nowrap {
  white-space: nowrap;
}
.sw .hwb.ok:not(.sel) {
  color: #15803d;
}

/* «Проверка» и присланные работы */
.dr .clip {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  color: #1d4ed8;
  font-size: 13px;
  font-weight: 600;
}
.asked {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.said {
  margin: 2px 0 8px;
  padding: 6px 9px;
  border-radius: 8px;
  background: #f4f6fb;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.vmarks {
  display: flex;
  gap: 6px;
}
.vmarks button {
  flex: 1;
  padding: 10px 0;
  font-size: 16px;
  font-weight: 600;
}
.vmarks .kept {
  background: #dbe6fe;
  border: 2px dashed #1d4ed8;
  color: #1e3a8a;
}
.photo {
  display: block;
  max-width: 100%;
  border-radius: 8px;
  cursor: zoom-in;
}
.big {
  position: fixed;
  z-index: 2147483645;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  background: #1f2a44;
  color: #fff;
  font:
    15px/1.35 system-ui,
    sans-serif;
}
.bigin {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  overflow: auto;
  padding: 14px;
}
.bigin > * {
  margin: auto;
}
.big .photo {
  max-height: 100%;
  background: #fff;
}
.big .photo.side:not(.full) {
  position: absolute;
  top: 50%;
  left: 50%;
  translate: -50% -50%;
}
.big .photo.full {
  max-width: none;
  max-height: none;
  cursor: zoom-out;
}
.ptools {
  flex: none;
  justify-content: center;
  padding: 8px;
}
.big .ptools button {
  --icon: #1e3a8a;
  color: #1e2a44;
}
.big .ptools {
  background: #16203a;
}
.ready {
  display: block;
  width: 100%;
  margin-top: 4px;
  padding: 6px 9px;
  text-align: left;
}
.ready small {
  display: block;
  color: #5a6478;
}
.ready span {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

/* ЦДЗ */
.st .tries {
  width: auto;
  flex: none;
}
.dd.full {
  width: 100%;
}
.st .dgv.new {
  background: #dbe6fe;
  border: 2px dashed #1d4ed8;
  color: #1e3a8a;
}
/* строка «За что?» и строка столбцов одной высоты: выбрали вид — список под ними не сдвигается */
.stick .cols {
  min-height: 27px;
}
.stick .cols .plus {
  height: 27px;
  padding-top: 0;
  padding-bottom: 0;
}

/* вкладки и значки в одной строке */
.hd {
  align-items: stretch;
  padding: 0 6px 0 4px;
}
.hd > b {
  padding: 8px;
}
.hd > .row {
  flex: none;
  align-items: center;
}
.hd .tabs {
  flex: 1;
  min-width: 0;
  padding: 0;
  border: 0;
}
/* между вкладками и значками остаётся место, за которое панель перетаскивают */
.hd .tabs button {
  flex: 0 1 auto;
  padding: 8px 6px 6px;
}

/* открытый день урока: «‹ вт, 8 дек ▾ ›» */
.step {
  display: flex;
  flex: none;
  gap: 3px;
}
.step .arr {
  width: 26px;
  min-width: 26px;
}
.step .day {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 96px; /* под «пт, 18 дек»: стрелки стоят на месте, какой день ни открой */
  gap: 3px;
  padding: 7px 6px;
}
.step .day .ic {
  width: 13px;
  height: 13px;
}
.step .date {
  color: #1d4ed8;
  font-weight: 600;
}

/* фамилия — кнопка: под учеником откроется комментарий */
.st button.nm {
  flex: 1;
  width: auto;
  min-width: 0;
  overflow: hidden;
  padding: 0;
  border: 0;
  background: none;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.st button.nm.off {
  color: #6b7488;
}
.st button.nm[aria-expanded="true"] {
  color: #1d4ed8;
}
.notebox {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 5px 0 8px 26px;
}
.spare {
  background: #fff;
  color: #1b2333;
}
/* у отметки есть комментарий */
.noted {
  position: relative;
}
.st button.noted {
  overflow: visible;
}
.noted::after {
  content: "";
  position: absolute;
  top: -3px;
  right: -3px;
  width: 8px;
  height: 8px;
  border: 1.5px solid #fff;
  border-radius: 50%;
  background: #ea8a0c;
}

/* «Проверить» */
.st.ck {
  gap: 6px;
  padding: 3px 0;
}
.st.ck + .under {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 4px 0 8px 26px;
}
.st .dgv {
  flex: none;
  justify-content: center;
  width: 38px;
  padding: 0;
  font-weight: 600;
}
.dgv > span {
  flex: none;
  overflow: visible;
}
.dgv > small {
  display: none;
}
.st .dgv.none {
  color: #6b7488;
}
.st button.wk {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 3px;
  width: auto;
  padding: 0 5px;
  border-color: transparent;
  background: none;
  color: #5a6478;
  --icon: #6b7488;
  --icon-fill: transparent;
}
.st button.wk.new {
  background: #eaf0ff;
  color: #1d4ed8;
  font-weight: 600;
  --icon: #1d4ed8;
}
.dd.more {
  flex: none;
  justify-content: center;
  width: 36px;
  padding: 7px 0;
}
.allw {
  position: sticky;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px;
  border-color: #1d4ed8;
  background: #eaf0ff;
  color: #1d4ed8;
  font-size: 15px;
  font-weight: 600;
}
.allw:hover {
  background: #dbe6fe;
}
.allw.pale {
  border-color: #cfd6e4;
  background: #fff;
  color: #5a6478;
  font-weight: 400;
}

.hd .row button.gear {
  padding: 5px 4px;
}
.hd .tabs {
  gap: 2px;
}

/* две равные кнопки в ряд */
.row.pair {
  flex-wrap: nowrap;
}
.pair > button {
  flex: 1;
}

/* замочек на итогах */
.bar.locked {
  min-height: 36px;
  padding: 0 10px;
  border: 1px solid #cfd6e4;
  border-radius: 8px;
  background: #f4f6fb;
}

/* строка «за что» и справа то, что нужно включённому режиму: срок точки или «Поставить: 2» */
.formrow {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 27px;
}
.formrow > :first-child {
  flex: 1;
  min-width: 0;
}
.formrow > button {
  flex: none;
  width: auto;
  justify-content: center;
  height: 27px;
  padding: 0 10px;
  font-size: 13px;
}
.formrow > .date {
  border-color: #7c3aed;
  color: #4c1d95;
  font-weight: 600;
}
.st .sdal {
  color: #4c1d95;
  font-size: 13px;
  font-style: normal;
  white-space: nowrap;
}

/* что умеет строка, видно под мышью */
.st button.nm {
  display: flex;
  align-items: center;
  gap: 5px;
}
.nm u {
  flex: 0 1 auto;
  text-decoration: none;
  overflow: hidden;
  font-style: normal;
  text-overflow: ellipsis;
}
.nm .ic {
  display: none;
  flex: none;
}
.st:hover .nm .ic,
.nm:focus-visible .ic {
  display: block;
}
.slide .link {
  padding: 0;
  font-size: 12.5px;
  line-height: inherit;
}
.deal:hover .slide,
.deal:focus-within .slide,
.deal.open .slide {
  opacity: 1;
}
.deal:hover small,
.deal:focus-within small,
.deal.open .dealt small {
  visibility: hidden;
}

/* работы закончились */
.ln.done b {
  font-weight: 600;
}
.ln.done {
  padding: 5px 0;
  border-bottom: 1px solid #eef1f7;
}

/* ответ ученику на работу: отдельно от комментария к отметке */
.reply {
  display: flex;
  align-items: stretch;
  gap: 6px;
  margin: 6px 0 10px;
}
.reply textarea {
  flex: 1;
  min-width: 0;
  min-height: 0;
  margin: 0;
}
.reply button {
  flex: none;
  max-width: 92px;
  white-space: normal;
}

.regbar {
  display: grid;
  gap: 6px;
}
.st .cam {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 3px;
  width: auto;
  min-width: 34px;
  height: 30px;
  padding: 0 6px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
}
.st .cam.ok {
  --icon: #14532d;
  background: #e3f4e9;
  border: 1.5px solid #15803d;
  color: #14532d;
}
.st .cam.wait {
  --icon: #1e3a8a;
  background: #e8eefd;
  border: 1.5px solid #1d4ed8;
  color: #1e3a8a;
}
.st .cam.new {
  border-style: dashed;
  border-color: #1d4ed8;
}
.st .cam.no {
  --icon: #9a3412;
  background: #fff3e6;
  border: 1.5px solid #ea8a2f;
  color: #9a3412;
}
.inktools {
  flex: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  padding: 8px;
}
.big .inktools {
  background: #16203a;
}
.inktools button,
.inktools select {
  --icon: #1e3a8a;
  min-width: 38px;
  height: 36px;
  padding: 0 9px;
  font-size: 17px;
  font-weight: 700;
  color: #1e2a44;
  background: #fff;
  border: 1.5px solid #cbd3e1;
  border-radius: 8px;
}
.inktools select {
  max-width: 150px;
  font-size: 14px;
  font-weight: 600;
}
.inktools .sel {
  background: #dbe6fe;
  border-color: #1d4ed8;
  box-shadow: 0 0 0 2px #7ea2f5;
}
.inktools .inkdot {
  position: relative;
  min-width: 30px;
  padding: 0;
}
.inktools .inkdot::before {
  content: "";
  position: absolute;
  inset: 8px 6px;
  border-radius: 50%;
  background: var(--ink);
}
.inkout {
  position: relative;
  flex: none;
}
.inkout.draw {
  cursor: crosshair;
  touch-action: none;
}
.inksheet {
  position: absolute;
  top: 50%;
  left: 50%;
}
.inksheet img,
.inksheet .ink {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  user-select: none;
}
.inksheet .ink {
  pointer-events: none;
}
.inksheet .inktext {
  position: absolute;
  width: 230px;
  margin-top: -18px;
  transform-origin: 0 18px;
  font-size: 16px;
  color: #1e2a44;
  background: #fff;
  border: 2px solid #1d4ed8;
}
`;

// ===== src/page/panel/dropdown.js =====
/**
 * Выпадающий список в стиле панели вместо <select>, который браузер не даёт оформить.
 *
 * Кнопка списка пересоздаётся при каждой render(), поэтому раскрытый список живёт отдельно, прямо в .box,
 * и находит свою кнопку по подписи (aria-label). Клавиши: стрелки, Home, End, Enter, Esc и первые буквы.
 */

/** Раскрытый список: { label, node, top } или null. top — где была кнопка при открытии. */
let openedDropdown = null;

const dropdownButton = label => [...ui.box.querySelectorAll(".dd")].find(b => b.getAttribute("aria-label") === label);

/** Закрыть список. focus — вернуть фокус на кнопку. */
function closeDropdown(focus) {
  if (!openedDropdown) {
    return;
  }
  const { label, node } = openedDropdown;
  openedDropdown = null;
  node.remove();
  const button = dropdownButton(label);
  if (button) {
    button.setAttribute("aria-expanded", "false");
    focus && button.focus();
  }
}

/** Панель прокрутили: если кнопка уехала из-под списка, закрываем его. */
function onPanelScroll() {
  const button = openedDropdown && dropdownButton(openedDropdown.label);
  if (button && Math.abs(button.getBoundingClientRect().top - openedDropdown.top) > 2) {
    closeDropdown();
  }
}

/** После render(): кнопка новая, а если её больше нет, список закрываем. */
function refreshDropdown() {
  if (!openedDropdown) {
    return;
  }
  const button = dropdownButton(openedDropdown.label);
  if (button && !button.disabled && !ui.box.hidden) {
    button.setAttribute("aria-expanded", "true");
  } else {
    closeDropdown();
  }
}

/** Поставить список под кнопкой или над ней, где больше места, не выходя за панель. */
function placeDropdown(node, button, minWidth) {
  const gap = 4;
  node.style.cssText = "left:0;top:0;width:100px";
  const scale = node.getBoundingClientRect().width / 100 || 1; // панель увеличена, когда вкладка уменьшена
  const box = ui.box.getBoundingClientRect();
  const at = button.getBoundingClientRect();
  const boxWidth = box.width / scale;
  const boxHeight = box.height / scale;
  const top = (at.top - box.top) / scale;
  const bottom = (at.bottom - box.top) / scale;
  const width = Math.min(Math.max(at.width / scale, minWidth), boxWidth - 16);
  const left = Math.max(8, Math.min((at.left - box.left) / scale, boxWidth - width - 10));
  node.style.cssText = `left:${left}px;top:0;width:${width}px`;
  const height = node.scrollHeight + 2;
  const below = boxHeight - bottom - gap - 8;
  const above = top - gap - 8;
  const down = height <= below || below >= above;
  const max = Math.min(height, down ? below : above);
  node.style.cssText = `left:${left}px;width:${width}px;max-height:${max}px;top:${down ? bottom + gap : top - gap - max}px`;
}

/** Показать всплывающую карточку у кнопки. Открытая раньше закрывается. */
function openPopup(node, button, label, minWidth) {
  closeDropdown();
  ui.box.append(node);
  openedDropdown = { label, node, top: button.getBoundingClientRect().top };
  placeDropdown(node, button, minWidth);
  button.setAttribute("aria-expanded", "true");
}

/** Раскрыть список. */
function openDropdown(button, options, value, on, label, tiles) {
  const spans = (tiles || []).flatMap(n => Array(n).fill(12 / n)); // ширина каждой плитки в двенадцатых долях ряда
  const items = options.map(([v, text, short], k) =>
    el(
      "div",
      {
        role: "option",
        tabIndex: -1,
        className: "ddi" + (String(v) === String(value) ? " cur" : ""),
        "aria-selected": String(String(v) === String(value)),
        "data-value": String(v),
        ...(tiles && { title: text, "aria-label": text, style: `grid-column:span ${spans[k]}` }),
        onclick: () => {
          closeDropdown();
          on(String(v));
          const next = dropdownButton(label);
          next && next.focus();
        },
      },
      el("span", {}, tiles && spans[k] < 12 ? short : text),
    ),
  );
  let typed = "";
  let typedAt = 0;
  const node = el(
    "div",
    {
      role: "listbox",
      className: "ddl" + (tiles ? " tiles" : ""),
      "aria-label": label,
      onkeydown: e => {
        const k = items.indexOf(ui.root.activeElement);
        const go = n => items[Math.max(0, Math.min(items.length - 1, n))].focus();
        const moves = {
          ArrowDown: () => go(k + (tiles ? 12 / spans[k] : 1)),
          ArrowUp: () => go(k - (tiles ? 12 / spans[k] : 1)),
          ...(tiles && { ArrowRight: () => go(k + 1), ArrowLeft: () => go(k - 1) }),
          Home: () => go(0),
          End: () => go(items.length - 1),
          Escape: () => closeDropdown(true),
          Tab: () => closeDropdown(true),
          Enter: () => items[k] && items[k].click(),
          " ": () => items[k] && items[k].click(),
        };
        if (moves[e.key]) {
          e.preventDefault();
          moves[e.key]();
        } else if (e.key.length === 1 && !e.ctrlKey && !e.altKey) {
          typed = Date.now() - typedAt < 900 ? typed + e.key.toLowerCase() : e.key.toLowerCase();
          typedAt = Date.now();
          const hit = items.find(x => x.textContent.toLowerCase().startsWith(typed));
          hit && hit.focus();
        }
      },
    },
    items,
  );
  openPopup(node, button, label, tiles ? 138 : 190);
  (items.find(x => x.classList.contains("cur")) || items[0]).focus();
}

/**
 * Выпадающий список. options: [[значение, подпись, короткая подпись для самой кнопки]], on получает значение строкой.
 * label — подпись для чтения с экрана, на экране должна быть одна такая. tiles — показать плитками: сколько в каждом ряду, например [3, 3, 1].
 */
function selectBox(options, value, on, label, tip, tiles) {
  const [, text, short] = options.find(([v]) => String(v) === String(value)) || options[0] || ["", ""];
  const button = el(
    "button",
    {
      type: "button",
      role: "combobox",
      className: "dd",
      "aria-label": label,
      "aria-haspopup": "listbox",
      "aria-expanded": "false",
      "data-value": String(value),
      title: tip || label,
      disabled: state.busy,
      onclick: e => {
        e.preventDefault();
        if (openedDropdown && openedDropdown.label === label) {
          closeDropdown(true);
        } else {
          openDropdown(e.currentTarget, options, value, on, label, tiles);
        }
      },
      onkeydown: e => {
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          e.currentTarget.click();
        }
      },
    },
    el("span", {}, short || text),
    el("small", { "aria-hidden": "true" }, "▾"),
  );
  return button;
}

// Щелчок мимо, прокрутка и смена размера закрывают список
addEventListener(
  "pointerdown",
  e => {
    const path = e.composedPath();
    if (openedDropdown && !path.includes(openedDropdown.node) && !path.includes(dropdownButton(openedDropdown.label))) {
      closeDropdown();
    }
  },
  true,
);
addEventListener("resize", () => closeDropdown());

// ===== src/page/panel/pupil-table.js =====
/**
 * Список с ровными столбцами: ширину столбца задаёт самая длинная ячейка, поэтому числа и кнопки стоят друг под другом.
 */

const AVERAGE_COLUMN = { text: "ср.", title: "Средний балл за период" };

/**
 * columns: подписи столбцов, строкой или { text, title } с пояснением при наведении; { wide } — столбец с именем, он забирает свободное место.
 * rows: [{ cells, after }] — ячейки по числу столбцов; after — что показать под строкой во всю ширину.
 */
function pupilTable(columns, rows) {
  const label = c => (typeof c === "string" ? c : c.text || "");
  const cell = (x, k) => el("div", { className: columns[k].wide ? "td wide" : "td" }, x);
  return el(
    "div",
    {
      className: "tbl",
      style: `grid-template-columns:${columns.map(c => (c.wide ? "minmax(0,1fr)" : "auto")).join(" ")}`,
    },
    columns.some(label) &&
      el(
        "div",
        { className: "th" },
        columns.map((c, k) => cell(label(c) && el("span", { title: c.title || "" }, label(c)), k)),
      ),
    rows.map(({ cells, after }) => [
      el("div", { className: "st" }, cells.map(cell)),
      after && el("div", { className: "under" }, after),
    ]),
  );
}

// ===== src/page/panel/date-picker.js =====
/**
 * Выбор даты в стиле панели вместо <input type="date">, календарь которого рисует браузер.
 * Раскрытый календарь — такая же всплывающая карточка, как у списков (dropdown.js): те же места, Esc и щелчок мимо.
 */

/** «2026-09-01» → «01.09.2026». */
const dateLabel = day => day.split("-").reverse().join(".");

/**
 * Кнопка с датой. value — «ГГГГ-ММ-ДД» или "", on получает новую дату,
 * near — какой месяц открыть, если даты ещё нет. text — своя надпись вместо даты.
 */
function dateBox(value, on, label, near, text) {
  return el(
    "button",
    {
      type: "button",
      className: "dd date" + (value ? "" : " blank"),
      "aria-label": label,
      "aria-haspopup": "dialog",
      "aria-expanded": "false",
      "data-value": value,
      title: label,
      onclick: e => {
        e.preventDefault();
        if (openedDropdown && openedDropdown.label === label) {
          closeDropdown(true);
        } else {
          openDatePicker(e.currentTarget, value, on, label, near);
        }
      },
    },
    text || (value ? dateLabel(value) : "Выбрать"),
  );
}

/** Раскрыть календарь под кнопкой. */
function openDatePicker(button, value, on, label, near) {
  let month = (value || near || today()).slice(0, 7);
  const node = el("div", { role: "dialog", className: "ddl dcal", "aria-label": label });
  const focusDay = day => {
    if (day.slice(0, 7) !== month) {
      month = day.slice(0, 7);
      fill();
    }
    node.querySelector(`[data-date="${day}"]`).focus();
  };
  const turn = by => {
    month = shiftMonth(month, by);
    fill();
    node.querySelector(by < 0 ? ".prev" : ".next").focus();
  };

  function fill() {
    const [y, m] = month.split("-").map(Number);
    const first = (new Date(y, m - 1, 1).getDay() + 6) % 7;
    const count = new Date(y, m, 0).getDate();
    const title = new Date(y, m - 1, 1).toLocaleDateString("ru-RU", { month: "long" });
    node.replaceChildren(
      el(
        "div",
        { className: "calh" },
        el("button", { className: "prev", "aria-label": "Предыдущий месяц", onclick: () => turn(-1) }, "‹"),
        el("b", {}, `${title[0].toUpperCase()}${title.slice(1)} ${y}`),
        el("button", { className: "next", "aria-label": "Следующий месяц", onclick: () => turn(1) }, "›"),
      ),
      el(
        "div",
        { className: "calg" },
        ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map(d => el("span", {}, d)),
        Array.from({ length: first }, () => el("i")),
        Array.from({ length: count }, (_, k) => {
          const day = `${month}-${pad2(k + 1)}`;
          return el(
            "button",
            {
              className: (day === value ? "sel " : "") + (day === today() ? "now" : ""),
              "data-date": day,
              "aria-label": dateLabel(day),
              onclick: () => {
                closeDropdown(true);
                on(day);
              },
            },
            String(k + 1),
          );
        }),
      ),
    );
  }

  node.onkeydown = e => {
    if (e.key === "Escape") {
      e.preventDefault();
      return closeDropdown(true);
    }
    const from = ui.root.activeElement && ui.root.activeElement.dataset.date;
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (from && step) {
      e.preventDefault();
      focusDay(shiftDay(from, step));
    }
  };
  fill();
  openPopup(node, button, label, 290);
  (node.querySelector(".sel") || node.querySelector(".next")).focus();
}

// ===== src/page/panel/mount.js =====
/**
 * Создание панели в Shadow DOM, открытие и закрытие, перетаскивание.
 */

/** Создать панель. */
function mount() {
  if (ui || !document.body) {
    return;
  }
  const host = el("div", { id: "mesh-helper" });
  const root = host.attachShadow({ mode: "open" });
  ["keydown", "keyup", "keypress"].forEach(e => host.addEventListener(e, x => x.stopPropagation()));
  const inp = el("textarea", {
    rows: 1,
    placeholder: "Иванову 5, Петров нет, всем 4…",
    "aria-label": "Команда",
    oninput: () => onCommandInput(inp.value),
    onkeydown: e => {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        if (!e.repeat) {
          onEnterPressed();
        }
      } else if (e.key === "Escape" && (state.calendarMonth || state.formPickerOpen)) {
        state.calendarMonth = null;
        state.formPickerOpen = false;
        render();
      } else if (e.key === "Escape") {
        setCommandText("");
        onCommandInput("");
      }
    },
  });
  const css = new CSSStyleSheet();
  css.replaceSync(PANEL_CSS);
  root.adoptedStyleSheets = [css]; // так не мешают запреты сайта
  // Поле ввода не пересоздаётся: иначе обрывается голосовой ввод Windows
  ui = {
    host,
    root,
    inp,
    tab: el("button", { className: "tab", onclick: openPanel }),
    top: el("div"),
    mic: el("button", { "aria-label": "Голосом", title: "Голосом", onclick: toggleMic }),
    view: el("div", { style: "display:flex;flex-direction:column;gap:12px" }),
  };
  ui.foot = el("div", { className: "ft" });
  ui.box = el(
    "div",
    { className: "box", role: "dialog", "aria-label": APP_NAME },
    (ui.hd = el(
      "div",
      { className: "hd" },
      (ui.title = el("b", {}, APP_NAME)), // пока не вошли и вкладок нет
      (ui.tabs = el("div", { className: "tabs", role: "tablist" })),
      el(
        "div",
        { className: "row" },
        (ui.cb = el(
          "button",
          {
            className: "gear",
            "aria-label": "Строка команды",
            title: "Команда: сказать или написать, например «Иванову 5, Петров нет»",
            onclick: () => {
              state.commandOpen = !(state.commandOpen && state.tab === "les");
              if (!state.commandOpen && state.commandText) {
                setCommandText("");
                onCommandInput("");
              }
              const o = settings.get();
              o.cmd = state.commandOpen;
              settings.set(o);
              if (state.tab !== "les") {
                setTab("les");
              }
              render();
              if (state.commandOpen) {
                ui.inp.focus();
              }
            },
          },
          icon("say", 22),
        )),
        (ui.gear = el(
          "button",
          {
            className: "gear",
            "aria-label": "Настройки",
            title: "Настройки",
            onclick: () => setTab(state.tab === "set" ? "les" : "set"),
          },
          icon("gear", 22),
        )),
        (ui.help = el(
          "button",
          {
            className: "gear",
            "aria-label": "Как пользоваться",
            title: "Как пользоваться тем, что сейчас на экране",
            onclick: () => toggleHelp(),
          },
          icon("question", 22),
        )),
        el(
          "button",
          { className: "gear", "aria-label": "Свернуть", title: "Свернуть", onclick: closePanel },
          icon("close", 22),
        ),
      ),
    )),
    el("div", { className: "bd" }, ui.top, (ui.cmd = el("div", { className: "cmd" }, inp, ui.mic)), ui.view),
    ui.foot,
  );
  root.append(ui.tab, ui.box);
  ui.box.append(
    (ui.grip = el("div", {
      className: "grip",
      title: "Потяни, чтобы сделать панель шире или уже. Двойной щелчок вернёт обычную ширину",
    })),
  );
  ui.view.parentElement.addEventListener("scroll", onPanelScroll, { passive: true });
  makePanelDraggable(ui.hd);
  makePanelResizable(ui.grip);
  makeTabSlidable(ui.tab);
  for (const e of [ui.tab, ui.box]) {
    e.addEventListener("pointermove", wakeServiceWorker, { passive: true });
  }
  ui.box.addEventListener(
    "click",
    e => {
      if (
        state.calendarMonth &&
        !e.composedPath().some(x => x.classList && (x.classList.contains("cal") || x.classList.contains("day")))
      ) {
        state.calendarMonth = null;
        // вкладки и шапка срабатывают сразу, а нажатие мимо календаря только закрывает его
        if (!e.composedPath().some(x => x === ui.tabs || x === ui.hd)) {
          e.stopPropagation();
          e.preventDefault();
          render();
        }
      }
    },
    true,
  );
  watchHomeworkAddresses();
  new MutationObserver(squeezeOverlaysSoon).observe(document.body, { childList: true, subtree: true });
  document.documentElement.append(host);
  render();
}

// Кнопку можно передвинуть вверх или вниз, чтобы ничего не закрывала
function makeTabSlidable(t) {
  let moved = false;
  t.addEventListener("pointerdown", e => {
    if (e.button) {
      return;
    }
    const y0 = e.clientY;
    const b0 = parseFloat(t.style.bottom) || 0;
    moved = false;
    let y = null;
    const mv = m => {
      const d = (y0 - m.clientY) * zoomFactor;
      if (y === null && Math.abs(d) < 6) {
        return;
      }
      moved = true;
      y = Math.max(8, Math.min(realHeight() - 190, b0 + d));
      t.style.bottom = y + "px";
    };
    const up = () => {
      t.removeEventListener("pointermove", mv);
      t.removeEventListener("pointerup", up);
      t.removeEventListener("pointercancel", up);
      if (y !== null) {
        const o = settings.get();
        o.tabY = Math.round(y);
        settings.set(o);
      }
    };
    t.setPointerCapture(e.pointerId);
    t.addEventListener("pointermove", mv);
    t.addEventListener("pointerup", up);
    t.addEventListener("pointercancel", up);
  });
  t.addEventListener(
    "click",
    e => {
      if (moved) {
        moved = false;
        e.stopImmediatePropagation();
        e.preventDefault();
      }
    },
    true,
  );
}

/** Изменение ширины за левый край. */
function makePanelResizable(g) {
  g.addEventListener("pointerdown", e => {
    if (e.button) {
      return;
    }
    e.preventDefault();
    let w = 0;
    const mv = m => {
      w = Math.round(Math.max(360, Math.min(realWidth() - 560, realWidth() - m.clientX * zoomFactor)));
      dockPanel(w);
    };
    const up = () => {
      g.removeEventListener("pointermove", mv);
      g.removeEventListener("pointerup", up);
      g.removeEventListener("pointercancel", up);
      if (w) {
        const o = settings.get();
        o.w = w;
        settings.set(o);
        dockedWidth = -1;
        render();
      }
    };
    g.setPointerCapture(e.pointerId);
    g.addEventListener("pointermove", mv);
    g.addEventListener("pointerup", up);
    g.addEventListener("pointercancel", up);
  });
  g.addEventListener("dblclick", () => {
    const o = settings.get();
    delete o.w;
    settings.set(o);
    render();
  });
}

/** Перетаскивание за шапку. */
function makePanelDraggable(hd) {
  hd.title = "Можно перетащить за шапку и сделать отдельным окном. Двойной щелчок вернёт на место";
  hd.addEventListener("pointerdown", e => {
    if (e.button) {
      return;
    }
    const q = ui.box.getBoundingClientRect();
    const dx = Math.min(e.clientX - q.left, 300 / zoomFactor);
    const dy = e.clientY - q.top;
    let pos = null;
    const mv = m => {
      if (!pos && Math.hypot(m.clientX - e.clientX, m.clientY - e.clientY) < 6) {
        return;
      }
      pos || hd.setPointerCapture(e.pointerId); // раньше нельзя: нажатие не дошло бы до вкладки под мышкой
      pos = [(m.clientX - dx) * zoomFactor, (m.clientY - dy) * zoomFactor];
      ui.box.style.right = "auto";
      ui.box.style.left = pos[0] + "px";
      ui.box.style.top = pos[1] + "px";
    };
    const up = () => {
      removeEventListener("pointermove", mv, true);
      removeEventListener("pointerup", up, true);
      removeEventListener("pointercancel", up, true);
      if (pos) {
        const o = settings.get();
        o.pos = pos;
        settings.set(o);
        render();
      }
    };
    addEventListener("pointermove", mv, true);
    addEventListener("pointerup", up, true);
    addEventListener("pointercancel", up, true);
  });
  // не dblclick: после первого нажатия вкладка перерисована, и двойного щелчка по ней браузер не видит
  hd.addEventListener("click", e => {
    const o = settings.get();
    if (e.detail !== 2 || !o.pos || (e.target.closest && e.target.closest(".gear"))) {
      return;
    }
    delete o.pos;
    settings.set(o);
    render();
  });
}

function closePanel() {
  if (isGuestPage()) {
    state.guestOpen = false;
  } else {
    state.open = false;
  }
  render();
}

function openPanel() {
  if (isGuestPage()) {
    state.guestOpen = true;
    return render();
  }
  state.open = true;
  chooseLessonsView();
  render();
  if (!state.lessons.length && !catchUpNeeded) {
    loadDay();
  }
  if (state.tab === "les") {
    catchUp();
  }
  if (state.commandOpen) {
    ui.inp.focus();
  }
}

addEventListener(
  "keydown",
  e => {
    if (e.altKey && e.code === "KeyM" && !e.ctrlKey && ui) {
      e.preventDefault();
      isPanelWanted() ? closePanel() : openPanel();
    }
  },
  true,
);

// ===== src/page/panel/bell.js =====
/**
 * Начался новый урок — переключаемся на него, если панель давно не трогали.
 */

// Начался новый урок — переключаемся сами, но не под рукой: только если три минуты ничего не нажимали
let lastTouchAt = 0;

/** Свои уроки, которые идут прямо сейчас. Где ведёт другой, туда не зовём. */
const lessonsNow = () =>
  state.lessons.filter(l => !l.given && core.mins(l.begin) <= minuteNow() && minuteNow() < core.mins(l.end));

const currentLessonBegin = () => (lessonsNow()[0] || {}).begin || null;

/**
 * Открыли панель: идёт урок — показываем его, на перемене и после уроков — то, что учитель выбрал в настройках
 * (homeView): последний открытый класс или список уроков дня.
 */
function chooseLessonsView() {
  if (!onLessonsTab() || state.day !== today() || !state.lessons.length || state.plan || state.commandText.trim()) {
    return;
  }
  if (Date.now() - lastTouchAt < 180000) {
    return; // только что здесь работали: не уводим
  }
  const now = lessonsNow();
  if (now.length) {
    if (!now.some(l => l.id === state.selectedLessonId)) {
      state.lessonSlot = now[0].begin;
      selectLesson(now[0].id);
    }
    state.tab = "les";
  } else if (settings.get().homeView === "day") {
    state.tab = "day";
    loadDaySummary();
  }
}

function followBell() {
  if (
    state.day !== today() ||
    state.loading ||
    state.busy ||
    pendingClicks.size ||
    state.commandText.trim() ||
    state.plan ||
    recording ||
    Date.now() - lastTouchAt < 180000
  ) {
    return;
  }
  const c = lessonsNow();
  if (!c.length || state.lessonSlot === c[0].begin) {
    return;
  }
  state.lessonSlot = c[0].begin;
  if (c.some(l => l.id === state.selectedLessonId)) {
    return;
  }
  if (state.tab === "day") {
    state.tab = "les";
  }
  selectLesson(c[0].id);
  state.message = { t: `Начался урок, открыла ${(core.classOf(c[0].group) || c[0].group).toUpperCase()}` };
  render();
}

// ===== src/page/panel/day-strip.js =====
/**
 * Ленты дней: над списком уроков, внутри урока и внутри внеурочки.
 */

// Расписание вокруг открытого дня, одно на все ленты: { at, from, to, d — уроки, clubs — внеурочка, p — загружается }
let mySchedule = null;

const SCHEDULE_AROUND = 45; // дней в каждую сторону
const SCHEDULE_FRESH_MS = 600000;

function scheduleAround() {
  const day = state.day || today();
  const known = mySchedule;
  const isEnough =
    known &&
    Date.now() - known.at < (known.clubs ? SCHEDULE_FRESH_MS : SCHEDULE_FRESH_MS / 10) &&
    day >= shiftDay(known.from, 14) &&
    day <= shiftDay(known.to, -14);
  if (!isEnough && !(known && known.p)) {
    const from = shiftDay(day, -SCHEDULE_AROUND);
    const to = shiftDay(day, SCHEDULE_AROUND);
    mySchedule = { ...(known || { from, to }), at: Date.now(), p: true };
    Promise.all([loadMyLessons({ from, to }), loadClubs(from, to)])
      .then(([d, clubs]) => {
        mySchedule = { at: Date.now(), from, to, clubs, d: d.filter(i => i.id && i.group_id && !i.cancelled) };
        render();
      })
      .catch(() => {
        mySchedule = { ...mySchedule, p: false, at: Date.now() };
      });
  }
  return mySchedule;
}

/** Занятия по дням: в каждом дне первое. items — [{ d, id }]. */
function firstOfEachDay(items) {
  const byDay = new Map();
  items.forEach(x => byDay.has(x.d) || byDay.set(x.d, x));
  return [...byDay.values()].sort((a, b) => a.d.localeCompare(b.d));
}

const daysOfClass = L =>
  firstOfEachDay(
    (scheduleAround().d || [])
      .filter(i => String(i.group_id) === String(L.groupId))
      .map(i => ({ d: dayOfItem(i), id: i.id })),
  );

const daysOfClub = c =>
  firstOfEachDay(
    (scheduleAround().clubs || [])
      .filter(x => String(x.groupId) === String(c.groupId))
      .map(x => ({ d: x.day, id: x.id })),
  );

/** Дни, когда есть хоть что-то: урок или внеурочка. Открытый день в списке всегда, даже выходной. */
function teachingDays() {
  const { d = [], clubs } = state.day && !state.loading ? scheduleAround() : mySchedule || {};
  const days = [...d.map(dayOfItem), ...(clubs || []).map(c => c.day), viewedDay()];
  return [...new Set(days)].sort();
}

/** Соседний день с занятиями, если расписание вокруг уже знаем; иначе null. */
function knownDayAfter(day, dir) {
  if (!mySchedule || !mySchedule.d || !mySchedule.clubs || day < mySchedule.from || day > mySchedule.to) {
    return null;
  }
  const days = teachingDays().filter(d => (dir > 0 ? d > day : d < day));
  return (dir > 0 ? days[0] : days[days.length - 1]) || null;
}

/** Что известно о дне, пока он грузится: сами уроки без отметок и ДЗ. null — ещё ничего. */
function dayPreview(day) {
  if (!mySchedule || !mySchedule.d || day < mySchedule.from || day > mySchedule.to) {
    return null;
  }
  return {
    lessons: lessonsFromSchedule(mySchedule.d.filter(i => dayOfItem(i) === day)),
    clubs: (mySchedule.clubs || []).filter(c => c.day === day),
  };
}

/** До пяти дней вокруг открытого. */
function windowAround(all, at) {
  const from = Math.max(0, Math.min(at - 2, all.length - 5));
  return all.slice(from, from + 5);
}

const shortDate = d => (d === today() ? "сегодня" : dayShort(d).replace(/^[^,]+,\s*/, ""));

/** Лента над списком уроков: стрелки, ближайшие дни и календарь для далёких. */
function daysBar(blocked) {
  const all = teachingDays();
  const arrow = (dir, sign, label) =>
    el(
      "button",
      { className: "arr", "aria-label": label, title: label, disabled: blocked, onclick: () => stepDay(dir) },
      sign,
    );
  return [
    el(
      "div",
      { className: "days", role: "group", "aria-label": "Дни с уроками" },
      arrow(-1, "‹", "Предыдущий день с уроками"),
      windowAround(all, all.indexOf(viewedDay())).map(d => {
        const isOpen = d === viewedDay();
        return el(
          "button",
          {
            className: isOpen ? "sel" : "",
            "aria-pressed": String(isOpen),
            "aria-label": "Открыть " + dayName(d),
            title: dayName(d),
            disabled: blocked,
            onclick: () => isOpen || openDay(d),
          },
          isOpen && d !== today() ? dayShort(d) : shortDate(d),
        );
      }),
      arrow(1, "›", "Следующий день с уроками"),
    ),
    calendarButton(blocked, true),
  ];
}

/**
 * Кнопка календаря. В списке стоит рядом с лентой дней и показывает все уроки; text — открытый день,
 * так она выглядит внутри урока и внеурочки, где отмечены дни только этого класса.
 */
const calendarButton = (blocked, isList, text) =>
  el(
    "button",
    {
      className: "day" + (text && viewedDay() !== today() ? " date" : ""),
      title: "Выбрать день в календаре",
      "data-day": viewedDay(),
      "aria-label": "Выбрать день: " + dayName(viewedDay()),
      "aria-expanded": String(!!state.calendarMonth),
      disabled: blocked,
      onclick: () =>
        state.calendarMonth ? ((state.calendarMonth = null), render()) : openCalendar(viewedDay().slice(0, 7)),
    },
    text ? [text, " ▾"] : icon("calendar"),
  );

/** День открытого урока: стрелки — соседние уроки этого класса, нажатие на дату — его календарь. */
const dayStepper = L => stepperOf(daysOfClass(L), L.group, x => openDay(x.d, x.id));

/** all — [{ d, id }] по порядку, go открывает день. */
function stepperOf(all, group, go) {
  const at = all.findIndex(x => x.d === state.day);
  const off = state.loading || state.busy || pendingClicks.size > 0;
  const c = (core.classOf(group) || "класса").toUpperCase();
  const arrow = (x, sign, label) =>
    el(
      "button",
      {
        className: "arr",
        disabled: off || !x,
        "aria-label": label,
        title: x ? `${label}: ${dayName(x.d)}` : label,
        onclick: () => go(x),
      },
      sign,
    );
  return el(
    "div",
    { className: "step", role: "group", "aria-label": `Уроки ${c} по дням` },
    arrow(at > 0 && all[at - 1], "‹", `Предыдущий урок ${c}`),
    calendarButton(off, false, viewedDay() === today() ? "сегодня" : dayShort(viewedDay())),
    arrow(at >= 0 && all[at + 1], "›", `Следующий урок ${c}`),
  );
}

// ===== src/page/panel/calendar.js =====
/**
 * Календарь с отметками «свои уроки» и «замены».
 */

// Свой календарь: точками отмечены дни с уроками и заменами
const calendarCache = new Map();
const calendarWithoutClubs = new Set(); // месяцы, где внеурочка не загрузилась: спросим снова

/** Открыть месяц и загрузить дни с уроками. */
async function openCalendar(m) {
  state.calendarMonth = m;
  render();
  if (calendarCache.has(m) && !calendarWithoutClubs.has(m)) {
    return;
  }
  try {
    const days = {};
    const from = m + "-01";
    const to = shiftDay(shiftMonth(m, 1) + "-01", -1);
    const [lessons, clubs] = await Promise.all([loadMyLessons({ from, to }), loadClubs(from, to)]);
    const countsOn = d => (days[d] = days[d] || { own: 0, sub: 0, given: 0, clubs: 0, groups: {} });
    for (const i of lessons) {
      const d = countsOn(dayOfItem(i));
      isGivenAway(i) ? d.given++ : isSubstitution(i) ? d.sub++ : d.own++;
      d.groups[i.group_id] = d.groups[i.group_id] || { id: i.id, given: isGivenAway(i) };
    }
    (clubs || []).forEach(c => {
      const d = countsOn(c.day);
      d.clubs++;
      d.groups[c.groupId] = d.groups[c.groupId] || { id: c.id };
    });
    clubs ? calendarWithoutClubs.delete(m) : calendarWithoutClubs.add(m);
    calendarCache.set(m, days);
  } catch (e) {
    if (state.calendarMonth === m) {
      state.message = { bad: 1, t: "Не загрузила дни с уроками: " + e.message };
    }
  }
  if (state.calendarMonth === m) {
    render();
  }
}

/** Чей календарь: внутри урока и внеурочки — одного класса. null — все уроки. */
function calendarClass() {
  const club = openedClub();
  const L = state.tab === "les" && lessonById(state.selectedLessonId);
  return club
    ? { gid: club.groupId, name: classLabel(club.group), go: openClubOn }
    : L
      ? { gid: L.groupId, name: classLabel(L.group), go: (d, id) => openDay(d, id) }
      : null;
}

/** Календарь. */
function calendarCard() {
  const scope = calendarClass();
  const m = state.calendarMonth;
  const [y, k] = m.split("-").map(Number);
  const days = calendarCache.get(m);
  const first = (new Date(y, k - 1, 1).getDay() + 6) % 7;
  const n = new Date(y, k, 0).getDate();
  const title = new Date(y, k - 1, 1)
    .toLocaleDateString("ru-RU", { month: "long", year: "numeric" })
    .replace(" г.", "");
  return el(
    "div",
    { className: "cal", role: "dialog", "aria-label": "Календарь" },
    el(
      "div",
      { className: "calh" },
      el("button", { "aria-label": "Предыдущий месяц", onclick: () => openCalendar(shiftMonth(m, -1)) }, "‹"),
      el("b", {}, title[0].toUpperCase() + title.slice(1)),
      el("button", { "aria-label": "Следующий месяц", onclick: () => openCalendar(shiftMonth(m, 1)) }, "›"),
    ),
    el(
      "div",
      { className: "calg" },
      ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map(d => el("span", {}, d)),
      Array.from({ length: first }, () => el("i")),
      Array.from({ length: n }, (_, x) => {
        const d = `${m}-${pad2(x + 1)}`;
        const all = days && days[d];
        const own = scope && all && all.groups[scope.gid]; // урок этого класса
        const q = !scope ? all : own && { own: own.given ? 0 : 1, sub: 0, given: own.given ? 1 : 0, clubs: 0 };
        const free = holidayOn(d);
        const whose = free && free.classes ? `Каникулы только у ${free.classes.join(", ")}` : "Каникулы";
        return el(
          "button",
          {
            className:
              (d === viewedDay() ? "sel " : "") +
              (d === today() ? "now " : "") +
              (days && !q ? "none " : "") +
              (free ? (free.classes ? "part" : "free") : (first + x) % 7 > 4 && !q ? "off" : ""),
            "aria-label":
              dayName(d) +
              (q
                ? `, уроков ${q.own + q.sub}` +
                  (q.sub ? `, из них замен ${q.sub}` : "") +
                  (q.given ? `, вели за меня ${q.given}` : "") +
                  (q.clubs ? `, внеурочка ${q.clubs}` : "")
                : days
                  ? ", уроков нет"
                  : "") +
              (free ? `, ${whose.toLowerCase()}` : ""),
            disabled: !!scope && !!days && !own && d !== viewedDay(),
            title: scope
              ? own
                ? `Урок ${scope.name}`
                : days
                  ? `У ${scope.name} урока нет`
                  : ""
              : q
                ? `Моих уроков: ${q.own}` +
                  (q.sub ? `, замен: ${q.sub}` : "") +
                  (q.given ? `, вели за меня: ${q.given}` : "") +
                  (q.clubs ? `, внеурочка: ${q.clubs}` : "") +
                  (free ? `. ${whose}` : "")
                : free
                  ? whose
                  : days
                    ? "Уроков нет"
                    : "",
            onclick: () => {
              state.calendarMonth = null;
              d === viewedDay() ? render() : scope && own ? scope.go(d, own.id) : openDay(d);
            },
          },
          String(x + 1),
          el(
            "u",
            {},
            q && q.own + q.clubs > 0 && el("s", { className: "own" }),
            q && q.sub > 0 && el("s", { className: "sb" }),
            q && q.given > 0 && el("s", { className: "gv" }),
          ),
        );
      }),
    ),
    el(
      "div",
      { className: "calf" },
      el(
        "span",
        { className: "s" },
        days
          ? [
              ["own", scope ? `уроки ${scope.name}` : "мои уроки"],
              !scope && ["sb", "я заменяю"],
              Object.values(days).some(q => (scope ? (q.groups[scope.gid] || {}).given : q.given)) && [
                "gv",
                "вели за меня",
              ],
              ["fr", "каникулы"],
            ]
              .filter(Boolean)
              .map(([dot, text]) => el("span", { className: "key" }, el("s", { className: dot }), ` ${text}`))
          : "Ищу дни с уроками…",
      ),
      !scope &&
        el(
          "button",
          {
            onclick: () => {
              state.calendarMonth = null;
              viewedDay() === today() ? render() : openDay(today());
            },
          },
          "Сегодня",
        ),
    ),
  );
}

// ===== src/page/panel/day-tab.js =====
/**
 * Вкладка «Уроки», список дня: итоги по урокам и ДЗ.
 */

/** Перечитать отметки и «Н» уроков дня. Список виден сразу, числа подставляются по мере ответа МЭШ. */
async function loadDaySummary() {
  if (state.daySummary === "wait" || !state.lessons.length) {
    return;
  }
  state.daySummary = "wait";
  const stale = state.lessons.filter(
    l => !isLessonLoaded(l.id) || Date.now() - (state.marksLoadedAt[l.id] || 0) > 10000,
  );
  let problem = null;
  await Promise.all(
    stale.map(l =>
      loadMarks(l.id).then(render, e => {
        problem = e;
      }),
    ),
  );
  state.daySummary = null;
  if (problem) {
    state.message = { bad: 1, t: "Прочитала не все уроки дня: " + problem.message };
  }
  render();
}

/** Список уроков дня: что уже стоит, где пусто, что с ДЗ. */
function dayCard() {
  // пока грузится другой день, прежних уроков под новой датой быть не должно
  const isNext = state.loading && state.day !== viewedDay();
  const preview = isNext ? dayPreview(viewedDay()) : null;
  if (isNext && !preview) {
    return el("div", { className: "s" }, "Смотрю расписание…");
  }
  const { lessons, clubs: dayClubs } = preview || state;
  const row = l => {
    const all = Object.values(state.marks[l.id] || {}).flat();
    const m = all.filter(x => !/^(НВ|См)$/.test(x.v)).length;
    const a = absences[l.id];
    const n = a ? Object.keys(a).length : null;
    const known = !isNext && (isLessonLoaded(l.id) || state.daySummary !== "wait"); // ещё не прочитали — не говорим, что пусто
    const past = core.mins(l.end) <= minuteOfViewedDay();
    const now = state.day === today() && lessonsNow().includes(l);
    const none = known && past && !all.length && n === 0 && !l.given;
    const showsTotals = known && !none && (core.mins(l.begin) <= minuteOfViewedDay() || m > 0 || n > 0);
    return el(
      "div",
      {
        className: "dc" + (l.given ? " sub given" : l.sub ? " sub" : "") + (none ? " empty" : "") + (now ? " now" : ""),
      },
      el(
        "button",
        {
          className: "dr" + (l.id === state.selectedLessonId ? " cur" : ""),
          "data-id": l.id,
          title: l.group + ". Открыть урок",
          onclick: () => {
            state.tab = "les";
            selectLesson(l.id);
            openJournal(l);
          },
        },
        el("b", {}, `${core.nth(lessons, l)} · ${(core.classOf(l.group) || "").toUpperCase()}`),
        el("span", { className: "s" }, l.begin),
        formatTag(l),
        el("span", { className: "s one" }, subjectTitle(l)),
        !isNext && checkChip(l),
        now && el("em", { className: "live" }, "идёт"),
        el("span", { className: "dn" }, !known ? "…" : showsTotals ? `отметок ${m}` : ""),
        el("span", { className: "dn abs" }, showsTotals ? `Н ${n === null ? "?" : n}` : ""),
        icon("open", 16),
      ),
      none && el("div", { className: "dn why" }, "Журнал пустой"),
      known &&
        n === null &&
        past &&
        el("div", { className: "s why" }, "Н не загрузились. Открой урок, чтобы проверить."),
      isNext ? el("div", { className: "row lh hwr" }, el("span", { className: "s" }, "…")) : homeworkRow(l), // у двух уроков одного класса ДЗ общее, показываем у обоих
    );
  };
  const mine = lessons.filter(l => !l.sub && !l.given);
  const given = lessons.filter(l => l.given);
  const subs = lessons.filter(l => l.sub);
  const clubs = dayClubs || [];
  const own = [...mine.map(l => [l.begin, row(l)]), ...clubs.map(c => [c.begin, clubRow(c)])].sort((a, b) =>
    a[0].localeCompare(b[0]),
  );
  const heads = [mine.length > 0 && `Мои уроки: ${mine.length}`, clubs.length > 0 && `Внеурочка: ${clubs.length}`];
  const auto = !isNext && nextAutoSend();
  return el(
    "div",
    { className: "set" },
    own.length > 0 && subs.length + given.length > 0 && el("b", { className: "h2" }, heads.filter(Boolean).join(" · ")),
    own.map(([, node]) => node),
    subs.length > 0 && el("b", { className: "h2 subh" }, `Замены: ${subs.length}`),
    subs.map(row),
    given.length > 0 && el("b", { className: "h2 subh" }, `Вели за меня: ${given.length}`),
    given.map(row),
    !dayClubs && el("div", { className: "s" }, "Внеурочка не загрузилась."),
    auto &&
      el(
        "div",
        { className: "s row" },
        `⏰ Забытое ДЗ уйдёт само в ${auto}.`,
        el("button", { className: "link", onclick: () => openSettings("homework") }, "Изменить"),
      ),
  );
}

// ===== src/page/panel/club-screen.js =====
/**
 * Вкладка «Уроки», открытое занятие внеурочки: ученики с одной кнопкой «Н» и ДЗ под домиком.
 */

const NO_HOMEWORK_TEXT = "Не задано"; // так учителя пишут на внеурочке, где домашних заданий не бывает

/** Открытое занятие или null. */
const openedClub = () => (state.tab === "day" && (state.clubs || []).find(c => c.id === state.clubId)) || null;

/** Открыть занятие этого дня. fromMesh — его журнал уже открыт на странице. */
function openClub(c, fromMesh) {
  lastTouchAt = Date.now();
  state.tab = "day";
  state.clubId = c.id;
  state.clubText = "";
  state.clubHomeworkOpen = false;
  state.clubTarget = c.day;
  state.message = null;
  render();
  loadClubJournal(c);
  if (!fromMesh) {
    openJournal(c);
  }
}

/** Перейти к занятию другого дня, не показывая по дороге список уроков. */
async function openClubOn(day, id) {
  const from = openedClub();
  const to = ((mySchedule && mySchedule.clubs) || []).find(c => c.id === id);
  state.wantedClubId = id;
  await openDay(day, null, true, from ? null : to ? to.group : "внеурочка");
  state.wantedClubId = null;
  const club = (state.clubs || []).find(c => c.id === id);
  if (club && state.day === day) {
    openClub(club, true);
  }
}

const clubStepper = c => stepperOf(daysOfClub(c), c.group, x => openClubOn(x.d, x.id));

/** ДЗ на само это занятие, как его показывает домик над столбцом в МЭШ. */
const clubHomeworkOn = (c, day) => ((clubHomework[c.groupId] || {}).items || []).find(x => x.to === day);

/** Верхняя строка занятия: назад к списку и домик. */
function clubHead(c) {
  const info = clubHomework[c.groupId] || {};
  const set = clubHomeworkOn(c, c.day);
  const label = info.err ? "ДЗ не прочиталось" : set ? `ДЗ: ${set.text || "без текста"}` : "Задать ДЗ";
  return el(
    "div",
    { className: "nav" },
    el(
      "button",
      {
        className: "les",
        "aria-label": `К списку уроков. Открыто занятие ${c.group}`,
        title: `${c.group}, ${c.begin}. Нажми, чтобы вернуться к списку уроков`,
        disabled: state.busy,
        onclick: () => setTab("day"),
      },
      el("small", { "aria-hidden": "true" }, "←"),
      el("b", {}, clubTitle(c)),
      clubTag(),
      el("span", { className: "one" }, c.name),
    ),
    clubStepper(c),
    el(
      "button",
      {
        className: "hwb" + (set ? " ok" : ""),
        "aria-label": label,
        "aria-expanded": String(!!state.clubHomeworkOpen),
        title: label,
        disabled: state.busy || !info.items,
        onclick: () => {
          state.clubHomeworkOpen = !state.clubHomeworkOpen;
          render();
        },
      },
      icon(set ? "houseTick" : "housePlus"),
    ),
  );
}

/** Карточка ДЗ. «Не задано» ставит этот текст одним нажатием. */
function clubHomeworkCard(c) {
  const { dates = [] } = clubHomework[c.groupId] || {};
  const day = dates.includes(state.clubTarget) ? state.clubTarget : c.day;
  const set = clubHomeworkOn(c, day);
  const past = day < today();
  const target = selectBox(
    dates.map(d => [d, d === today() ? "сегодня" : dayShort(d)]),
    day,
    v => {
      state.clubTarget = v;
      render();
    },
    "На какое занятие ДЗ",
  );
  target.classList.add("tm", "wide");
  const ready = !state.busy && !!(clubRosters[c.groupId] || {}).ids;
  return el(
    "div",
    { className: "card" + (set ? " ok" : "") },
    el(
      "div",
      { className: "row lh", style: "flex-wrap:nowrap" },
      el("b", { style: "flex:1" }, "ДЗ на занятие"),
      target,
    ),
    set
      ? [
          el("div", {}, set.text || "без текста"),
          el(
            "div",
            { className: "row", style: "margin-top:6px" },
            el(
              "button",
              {
                className: homeworkToConfirm === set.id ? "warnb" : "",
                disabled: state.busy,
                onclick: () => removeClubHomework(c, set),
              },
              homeworkToConfirm === set.id ? "Точно убрать из МЭШ?" : "Убрать",
            ),
            homeworkToConfirm === set.id &&
              el(
                "button",
                {
                  onclick: () => {
                    homeworkToConfirm = null;
                    render();
                  },
                },
                "Оставить",
              ),
          ),
        ]
      : past
        ? el("div", { className: "s" }, "Не задано. Занятие прошло.")
        : [
            el("textarea", {
              className: "hwt",
              rows: 2,
              placeholder: "Например: закончить программу",
              "aria-label": `ДЗ для ${c.group}`,
              value: state.clubText || "",
              oninput: e => {
                lastTouchAt = Date.now();
                state.clubText = e.target.value;
              },
            }),
            el(
              "div",
              { className: "row" },
              el(
                "button",
                {
                  className: "go",
                  disabled: !ready,
                  onclick: () => {
                    const text = (state.clubText || "").trim();
                    if (!text) {
                      state.message = { bad: 1, t: "Напиши текст ДЗ." };
                      return render();
                    }
                    assignClubHomework(c, text, day);
                  },
                },
                state.busy ? "Задаю…" : "Задать",
              ),
              el(
                "button",
                {
                  disabled: !ready,
                  title: `Запишу в МЭШ «${NO_HOMEWORK_TEXT}»`,
                  onclick: () => assignClubHomework(c, NO_HOMEWORK_TEXT, day),
                },
                NO_HOMEWORK_TEXT,
              ),
            ),
          ],
  );
}

function clubPupilRow(c, s, no, name) {
  const by = clubAbsences[c.id];
  const absence = by && by[s.id];
  const wait = pendingClicks.has(`${c.id}|${s.id}|Н`);
  return el(
    "div",
    { className: "st" },
    el("small", {}, String(no + 1)),
    el("span", { className: absence ? "off" : "", title: s.name }, name),
    el(
      "button",
      {
        className: "ab" + (absence ? " sel" : "") + (isExcusedAbsence(absence) ? " up" : "") + (wait ? " wait" : ""),
        "aria-pressed": String(!!absence),
        "aria-label": `${s.name}: Н`,
        title: isExcusedAbsence(absence)
          ? "Уважительная причина"
          : absence
            ? "Нажми, чтобы убрать"
            : "Нажми, чтобы поставить",
        disabled: !by || state.busy || state.loading || c.day > today(),
        onclick: () => toggleClubAbsence(c, s),
      },
      by === null ? "?" : "Н",
    ),
  );
}

/** Экран занятия. */
function clubScreen(c) {
  const roster = clubRosters[c.groupId] || { loading: true };
  const again = text =>
    el(
      "div",
      { className: "msg bad" },
      el("div", {}, text),
      el("button", { style: "margin-top:6px", onclick: () => loadClubJournal(c) }, "Загрузить ещё раз"),
    );
  const name = roster.pupils && nameFormatter(roster.pupils.map(s => s.name));
  return el(
    "div",
    { className: "set" },
    state.clubHomeworkOpen && clubHomeworkCard(c),
    c.topic && el("div", { className: "s" }, c.topic),
    roster.err
      ? again(`Не загрузила список группы: ${roster.err}.`)
      : clubAbsences[c.id] === null
        ? again("МЭШ не отдал Н этого занятия, поэтому нажимать пока нельзя.")
        : roster.loading
          ? el("div", { className: "s" }, "Загружаю список группы…")
          : null,
    roster.pupils &&
      el(
        "div",
        {},
        roster.pupils.map((s, no) => clubPupilRow(c, s, no, name(s.name))),
      ),
    roster.unnamed > 0 &&
      el("div", { className: "s" }, `Ещё ${roster.unnamed} уч. МЭШ не назвал. Их Н поставь в самом МЭШ.`),
  );
}

// ===== src/page/panel/school-calendar-card.js =====
/**
 * Настройка учебного календаря: даты периодов и каникулы.
 * Правки копятся в state.calendarDraft и действуют только после «Сохранить».
 */

const PERIOD_TYPES_SHOWN = [
  ["q", "Четверти"],
  ["h", "Полугодия"],
  ["t", "Триместры"],
];

const CALENDAR_SOURCES = {
  own: "Твои даты.",
  mesh: "Даты из МЭШ.",
  default: "МЭШ даты не отдал, это примерные. Проверь их.",
};

/** Урок класса, чьи даты сейчас в форме; null — даты общие. */
const draftClass = draft =>
  draft.classes.length ? calendarClasses().find(l => classKey(l) === draft.classes[0]) : null;

/** Откуда даты. Если календарь МЭШ известен, но таких периодов в нём нет, так и говорим. */
function calendarSourceNote(draft) {
  const { type, day } = draft;
  const l = draftClass(draft);
  const { source } = calendarPeriods(type, day, l);
  if (source === "own" && l && !classCalendar(l, day)[type]) {
    return "Твои общие даты, те же, что у всех классов.";
  }
  if (source === "default" && meshCalendars(l).length) {
    const none = { q: "четвертей", h: "полугодий", t: "триместров" }[type];
    return `В МЭШ у ${l ? "этого класса" : "твоих классов"} ${none} нет. Даты примерные, проверь их.`;
  }
  return CALENDAR_SOURCES[source];
}

/** Взять в черновик даты, которые действуют сейчас: общие или первого выбранного класса. */
function fillCalendarDraft(draft) {
  const copy = x => x.map(r => [...r]);
  const l = draftClass(draft);
  for (const [type] of PERIOD_TYPES_SHOWN) {
    draft[type] = copy(calendarPeriods(type, draft.day, l).ranges);
  }
  draft.off = copy(calendarHolidays(draft.day, l).ranges);
  draft.changed = {};
}

/** Начать правку. */
function openSchoolCalendar(type) {
  state.calendarDraft = { day: viewedDay(), type, separate: false, classes: [] };
  fillCalendarDraft(state.calendarDraft);
}

/** Правка прямо из карточки класса: он уже выбран, а после сохранения возвращаемся к нему. */
function openClassCalendar(L) {
  const type = currentPeriod(L).type.replace("m", "q");
  state.calendarDraft = { day: viewedDay(), type, was: type, from: L.groupId, separate: true, classes: [classKey(L)] };
  fillCalendarDraft(state.calendarDraft);
  loadMyClasses();
}

/** Ушли с карточки класса: её правку дат закрываем. Правка из настроек ждёт. */
function dropClassDraft() {
  if (state.calendarDraft && state.calendarDraft.from) {
    state.calendarDraft = null;
  }
}

/** Для кого даты: для всех или для отмеченных классов. */
function calendarScope(draft) {
  const own = ownCalendar(draft.day).classes || {};
  const separate = on => {
    draft.separate = on;
    draft.classes = [];
    fillCalendarDraft(draft);
    render();
    if (on) {
      loadMyClasses();
    }
  };
  const toggle = key => {
    const first = !draft.classes.length;
    draft.classes = draft.classes.includes(key) ? draft.classes.filter(x => x !== key) : [...draft.classes, key];
    // Второй и следующие классы получают то, что уже в форме
    if (first || !draft.classes.length) {
      const l = draftClass(draft);
      fillCalendarDraft(draft);
      draft.type = l ? currentPeriod(l).type.replace("m", "q") : draft.type;
    }
    render();
  };
  const list = calendarClasses();
  return [
    el(
      "div",
      { className: "seg", role: "group", "aria-label": "Для кого даты" },
      [
        [false, "Для всех классов"],
        [true, "Для отдельных"],
      ].map(([v, name]) =>
        el(
          "button",
          {
            className: draft.separate === v ? "sel" : "",
            "aria-pressed": String(draft.separate === v),
            onclick: () => separate(v),
          },
          name,
        ),
      ),
    ),
    draft.separate && [
      el(
        "div",
        { className: "s" },
        state.myClasses === "wait"
          ? "Собираю твои классы…"
          : "Отметь классы, у которых всё не так, как у остальных. Точка — у класса уже свои даты.",
      ),
      el(
        "div",
        { className: "row chips" },
        list.map(l => {
          const key = classKey(l);
          const on = draft.classes.includes(key);
          return el(
            "button",
            {
              className: on ? "udon" : "",
              "aria-pressed": String(on),
              "aria-label": `Класс ${key.toUpperCase()}${own[key] ? ", свои даты" : ""}`,
              onclick: () => toggle(key),
            },
            key.toUpperCase() + (own[key] ? " •" : ""),
          );
        }),
      ),
    ],
  ];
}

/** Строка «подпись, с, по». key — раздел черновика, k — номер строки. */
function dateRangeRow(draft, key, k, label, onRemove) {
  const row = draft[key][k];
  const input = (side, title) =>
    dateBox(
      row[side],
      day => {
        row[side] = day;
        draft.changed[key] = true;
        render();
      },
      `${label}: ${title}`,
      row[1 - side] || draft.day,
    );
  return el(
    "div",
    { className: "range" },
    el("span", {}, key === "off" ? "Каникулы" : label),
    input(0, "начало"),
    el("i", {}, "–"),
    input(1, "конец"),
    onRemove && el("button", { className: "gear", "aria-label": `Убрать: ${label}`, onclick: onRemove }, "×"),
  );
}

/** Проверить черновик и сохранить. */
function saveCalendarDraft() {
  const draft = state.calendarDraft;
  const year = core.schoolYearOf(draft.day);
  const off = draft.off.filter(([a, b]) => a || b).sort((x, y) => x[0].localeCompare(y[0]));
  const patch = {};
  for (const [type] of PERIOD_TYPES_SHOWN) {
    if (type !== draft.type && !draft.changed[type]) {
      continue;
    }
    const problem = core.rangesProblem(
      draft[type],
      draft[type].map((_, k) => `${k + 1} ${PERIOD_NAMES[type]}`),
      year,
    );
    if (problem) {
      state.message = { bad: 1, t: problem };
      return render();
    }
    if (draft.changed[type]) {
      patch[type] = draft[type];
    }
  }
  if (draft.changed.off) {
    const problem = core.rangesProblem(
      off,
      off.map((_, k) => `Каникулы ${k + 1}`),
      year,
    );
    if (problem) {
      state.message = { bad: 1, t: problem };
      return render();
    }
    patch.off = off;
  }
  const isOnlyType = draft.classes.length > 0 && draft.was && draft.was !== draft.type;
  // Ничего не меняла, но нажала «Сохранить»: закрепляем то, что на экране. Поменяла только «Четверти» на «Триместры» — даты по-прежнему берём из МЭШ
  if (!Object.keys(patch).length && !isOnlyType) {
    patch[draft.type] = draft[draft.type];
    patch.off = off;
  }
  state.calendarDraft = null;
  const names = draft.classes.map(x => x.toUpperCase()).join(", ");
  const kind = { q: "четвертям", h: "полугодиям", t: "триместрам" }[draft.type];
  state.message = {
    t: names
      ? `Сохранила даты для ${names}. Отметки там считаю по ${kind}.`
      : "Сохранила даты. Они действуют для всех классов, кроме тех, у кого свои." +
        (draft.type === "t" ? " Вместо четвертей теперь триместры, у кого полугодия — остались." : ""),
  };
  saveCalendar(draft.day, patch, draft.classes, draft.type);
  render();
}

/** Раскрытая форма. */
function calendarForm(draft) {
  const { type, day } = draft;
  const own = ownCalendar(day);
  const separateOwn = draft.classes.filter(key => (own.classes || {})[key]);
  if (draft.separate && !draft.classes.length) {
    return el(
      "div",
      { className: "card" },
      calendarScope(draft),
      el(
        "button",
        {
          onclick: () => {
            state.calendarDraft = null;
            render();
          },
        },
        "Отмена",
      ),
    );
  }
  return el(
    "div",
    { className: "card" },
    calendarScope(draft),
    el(
      "div",
      { className: "seg", role: "group", "aria-label": "Какие периоды" },
      PERIOD_TYPES_SHOWN.map(([k, name]) =>
        el(
          "button",
          {
            className: k === type ? "sel" : "",
            "aria-pressed": String(k === type),
            onclick: () => {
              draft.type = k;
              render();
            },
          },
          name,
        ),
      ),
    ),
    el("div", { className: "s" }, calendarSourceNote(draft)),
    !draft.separate &&
      type === "t" &&
      el(
        "div",
        { className: "s" },
        "Сохранишь — триместры будут у всех, кто сейчас по четвертям. Полугодия не тронутся.",
      ),
    draft[type].map((_, k) => dateRangeRow(draft, type, k, `${k + 1} ${PERIOD_NAMES[type]}`)),
    el("b", { className: "h2" }, "Каникулы"),
    !draft.off.length && el("div", { className: "s" }, "Пока не указаны."),
    draft.off.map((_, k) =>
      dateRangeRow(draft, "off", k, `Каникулы ${k + 1}`, () => {
        draft.off.splice(k, 1);
        draft.changed.off = true;
        render();
      }),
    ),
    el(
      "button",
      {
        onclick: () => {
          draft.off.push(["", ""]);
          render();
        },
      },
      "+ Добавить каникулы",
    ),
    el(
      "div",
      { className: "row" },
      el("button", { className: "go", onclick: saveCalendarDraft }, "Сохранить даты"),
      el(
        "button",
        {
          onclick: () => {
            state.calendarDraft = null;
            state.message = null;
            render();
          },
        },
        "Отмена",
      ),
      separateOwn.length > 0 &&
        el(
          "button",
          {
            className: "link",
            onclick: () => {
              state.calendarDraft = null;
              state.message = { t: `${separateOwn.map(x => x.toUpperCase()).join(", ")}: снова общие даты.` };
              dropClassCalendars(day, separateOwn);
              render();
            },
          },
          "Вернуть общие даты",
        ),
      !draft.separate &&
        (own[type] || own.off) &&
        el(
          "button",
          {
            className: "link",
            onclick: () => {
              state.calendarDraft = null;
              state.message = { t: "Твои даты убраны, снова беру их из МЭШ." };
              saveCalendar(day, { [type]: null, off: null });
              render();
            },
          },
          "Вернуть даты МЭШ",
        ),
    ),
  );
}

/** Экран «Даты и каникулы» внутри настроек. */
const calendarPage = draft =>
  el(
    "div",
    { className: "set" },
    screenTitle("Даты и каникулы", () => {
      state.calendarDraft = state.message = null;
      render();
    }),
    el("div", { className: "s" }, "Беру их из МЭШ. Если у вас не так, впиши свои: для всех или для отдельных классов."),
    calendarForm(draft),
  );

// ===== src/page/panel/minimums-card.js =====
/**
 * «Настройки» → «Итоги» → минимумы: число напротив каждого класса. То же число стоит в карточке класса.
 * Много классов сразу — «Вставить списком»: меняются только классы из списка.
 */

/** Открыть экран внутри настроек: "minimums", "paste", "passes" или null — сами настройки. */
function openSettingsPage(page) {
  state.settingsPage = page;
  state.message = null;
  if (page) {
    loadYearClasses();
  }
  render();
  ui.view.parentElement.scrollTop = 0;
}

/** Что известно о полноте списка классов. */
function yearClassesNote(count) {
  if (state.yearClassesLoading) {
    return el("div", { className: "s" }, count ? "Ищу остальные классы за год…" : "Собираю классы за год…");
  }
  return (
    state.yearClassesFailed &&
    el(
      "div",
      { className: "msg warn" },
      el("div", {}, "МЭШ не отдал расписание на год. Здесь могут быть не все классы."),
      el("button", { onclick: () => loadYearClasses(true) }, "Повторить"),
    )
  );
}

const classAndSubject = (l, titles) =>
  [(core.classOf(l.group) || "").toUpperCase(), titles.get(l.groupId)].filter(Boolean).join(" ");

function minimumRow(l, titles, shown) {
  const name = classAndSubject(l, titles);
  return el(
    "label",
    { className: "row opt" },
    el("span", {}, name, el("small", {}, `за ${PERIOD_NAMES[periodType(l)]}`)),
    el("input", {
      type: "text",
      inputMode: "numeric",
      maxLength: 2,
      className: "tiny keepf",
      value: minimumOf(l) || "",
      placeholder: "—",
      "aria-label": `Минимум: ${name}`,
      onfocus: e => e.target.select(),
      onchange: e => {
        writeMinimums({ [l.groupId]: e.target.value });
        e.target.value = minimumOf(l) || "";
      },
      onkeydown: e => {
        if (e.key === "Enter") {
          const all = [...ui.view.querySelectorAll("input.tiny")];
          const next = all[all.indexOf(e.target) + 1];
          next ? next.focus() : e.target.blur();
        }
      },
      // пока курсор в поле, список не перерисовываем; дальше — только если пришли новые классы,
      // иначе перерисовка съела бы нажатие на кнопку, ради которого ушли из поля
      onblur: () => allMyClasses().length !== shown && setTimeout(render, 0),
    }),
  );
}

function minimumsPage() {
  const all = allMyClasses();
  const titles = classTitles(all);
  return el(
    "div",
    { className: "set" },
    screenTitle("Минимумы", () => openSettingsPage(null)),
    el("div", { className: "s" }, "Сколько отметок нужно за период. Сохраняется сразу."),
    yearClassesNote(all.length),
    all.length > 0 &&
      el(
        "div",
        { className: "opts" },
        all.map(l => minimumRow(l, titles, all.length)),
      ),
    el("button", { onclick: () => openSettingsPage("paste") }, "Вставить списком"),
  );
}

/**
 * Что изменит вставленный список: { rules, bad, found, strangers }.
 * found — [{ l, now, next }] по нашим классам, strangers — строки, которым не нашлось класса.
 */
function readPastedMinimums(text) {
  const { rules, bad } = core.parseMins(text);
  const all = allMyClasses();
  const used = new Set();
  const found = [];
  for (const l of all) {
    const own = rules.filter(r => core.target(l.group, l.subject, [r]).n > 0);
    own.forEach(r => used.add(r));
    if (own.length) {
      found.push({ l, now: minimumOf(l), next: core.target(l.group, l.subject, rules).n });
    }
  }
  const strangers = rules.filter(r => !used.has(r));
  return { rules, bad, found, strangers };
}

/** Записать: числа — классам, а строки — в список, чтобы период и новые классы тоже их знали. */
function applyPastedMinimums(text) {
  const { rules, found } = readPastedMinimums(text);
  const o = settings.get();
  const same = (a, b) => a.cls === b.cls && a.who === b.who && a.subj === b.subj;
  const kept = minimumText()
    .split("\n")
    .filter(line => line.trim() && !core.parseMins(line).rules.some(r => rules.some(x => same(x, r))));
  o.minText = [text.trim(), ...kept].join("\n");
  settings.set(o);
  writeMinimums(Object.fromEntries(found.map(x => [x.l.groupId, x.next])));
  state.minimumsDraft = "";
  openSettingsPage("minimums");
  state.message = { t: `Минимумы вписаны. Классов: ${found.length}.` };
  render();
}

function pastePreview(text) {
  const { bad, found, strangers } = readPastedMinimums(text);
  const titles = classTitles(allMyClasses());
  const changed = found.filter(x => x.now !== x.next);
  const lines = (list, name) =>
    list.slice(0, 4).map(name).join("; ") + (list.length > 4 ? ` и ещё ${list.length - 4}` : "");
  return [
    changed.map(x =>
      el(
        "div",
        { className: "row lh" },
        el("span", { style: "flex:1" }, classAndSubject(x.l, titles)),
        el("b", {}, `${x.now || "—"} → ${x.next}`),
      ),
    ),
    found.length > changed.length &&
      el("div", { className: "s" }, `Уже так и стоит: ${found.length - changed.length}.`),
    bad.length > 0 && el("div", { className: "msg warn" }, `Не поняла: ${lines(bad, x => x)}`),
    strangers.length > 0 &&
      el(
        "div",
        { className: "msg warn" },
        `Нет в расписании: ${lines(strangers, r => [(r.cls || r.who).toUpperCase(), r.subj].filter(Boolean).join(" "))}. Запомню на случай, если появится.`,
      ),
    text.trim() !== "" &&
      found.length + strangers.length > 0 &&
      el(
        "button",
        { className: "go", disabled: !!state.yearClassesLoading, onclick: () => applyPastedMinimums(text) },
        state.yearClassesLoading ? "Собираю классы…" : `Вписать (${found.length + strangers.length})`,
      ),
  ]
    .flat()
    .filter(Boolean);
}

function pasteMinimumsPage() {
  const preview = el("div", { className: "set" }, pastePreview(state.minimumsDraft));
  return el(
    "div",
    { className: "set" },
    screenTitle("Минимумы списком", () => openSettingsPage("minimums")),
    el(
      "div",
      { className: "s" },
      "По строке на класс, можно вставить из таблицы. Вместо класса можно фамилию ученика. Кого в списке нет, у тех ничего не изменится.",
    ),
    el("textarea", {
      className: "hwt",
      rows: 6,
      "aria-label": "Список минимумов",
      placeholder: "9-А Информатика 3 за четверть\n10-И Информатика 9 за полугодие",
      value: state.minimumsDraft,
      oninput: e => {
        state.minimumsDraft = e.target.value;
        preview.replaceChildren(...pastePreview(state.minimumsDraft)); // поле не пересоздаём, чтобы не сбить ввод
      },
    }),
    preview,
  );
}

// ===== src/page/panel/pass-classes-card.js =====
/**
 * «Настройки» → «Итоги» → предметы на зачёт: галочка у каждого класса. В таком классе вместо отметок зч и нзч.
 */

const passClasses = () => allMyClasses().filter(isPassClass);

function setPassClass(l, on) {
  const o = settings.get();
  o.passFinals = { ...o.passFinals, [l.groupId]: on ? 1 : 0 };
  settings.set(o);
  delete (state.finalsChoice || {})[periodKey(l)]; // выбранное раньше было для другого вида итога
  state.finalsConfirm = null;
  render();
}

function passClassesPage() {
  const all = allMyClasses();
  const titles = classTitles(all);
  return el(
    "div",
    { className: "set" },
    screenTitle("Предметы на зачёт", () => openSettingsPage(null)),
    el("div", { className: "s" }, "Отметь, где за период ставят зачёт, а не отметку. Сохраняется сразу."),
    yearClassesNote(all.length),
    all.length > 0 &&
      el(
        "div",
        { className: "opts" },
        all.map(l =>
          el(
            "label",
            { className: "row opt" },
            el("span", {}, classAndSubject(l, titles)),
            el("input", {
              type: "checkbox",
              checked: isPassClass(l),
              "aria-label": `Зачёт: ${classAndSubject(l, titles)}`,
              onchange: e => setPassClass(l, e.target.checked),
            }),
          ),
        ),
      ),
  );
}

// ===== src/page/panel/settings-tab.js =====
/**
 * «Настройки»: разделы, которые раскрываются по одному. Под названием видно, что выбрано сейчас.
 */

/** Открыть настройки сразу на нужном разделе. */
function openSettings(section) {
  state.settingsOpen = section;
  setTab("set");
}

/** Раздел: заголовок-кнопка и содержимое. */
function settingsSection(key, title, now, body) {
  const open = state.settingsOpen === key;
  return el(
    "div",
    { className: "sec" + (open ? " open" : "") },
    el(
      "button",
      {
        className: "sech",
        "aria-expanded": String(open),
        onclick: () => {
          state.settingsOpen = open ? null : key;
          render();
          if (!open && key === "quarter") {
            loadYearClasses();
          }
        },
      },
      el("b", {}, title),
      !open && now && el("span", { className: "s one" }, now),
      el("small", { "aria-hidden": "true" }, open ? "▴" : "▾"),
    ),
    open && el("div", { className: "set secb" }, body()),
  );
}

/** Галочка: apply меняет настройки, они сохраняются сразу. */
const settingsCheckbox = (checked, text, apply) =>
  el(
    "label",
    { className: "row chk" },
    el("input", {
      type: "checkbox",
      checked,
      onchange: e => {
        const o = settings.get();
        apply(o, e.target.checked);
        settings.set(o);
        render();
      },
    }),
    el("span", {}, text),
  );

const averageAsText = x => Number(x).toFixed(2).replace(".", ",");

const USUAL_THRESHOLDS = ["0.5", "0.55", "0.6", "0.65", "0.7"];

/** «4,63», «,63» или «63» → "0.63"; не порог — null. */
function parseThreshold(text) {
  const [, digits] =
    String(text).match(/^\s*(?:[34]?\s*[.,]\s*)?(\d{2})\s*$/) || String(text).match(/^\s*[34]\s*[.,]\s*(\d)\s*$/) || [];
  const n = digits ? +digits.padEnd(2, "0") : 0;
  return n ? String(n / 100) : null;
}

function saveThreshold(value) {
  const o = settings.get();
  o.round = value;
  settings.set(o);
  state.ownThreshold = false;
  state.message = null;
  render();
}

/** С какого среднего ставить пятёрку: обычные границы или своя. Дробная часть общая для 5, 4 и 3. */
function lowFinalRow() {
  const list = selectBox(
    [
      ["АЗ", "ставить аз"],
      ["2", "ставить 2"],
    ],
    lowFinal(),
    v => {
      const o = settings.get();
      o.lowFinal = v;
      settings.set(o);
      render();
    },
    "Если средний ниже тройки",
  );
  list.classList.add("tm", "wide");
  return el(
    "div",
    { className: "row", style: "flex-wrap:nowrap" },
    el("span", { style: "flex:1" }, `Средний ниже ${averageAsText(2 + roundingThreshold())}`),
    list,
  );
}

function roundingRow() {
  const now = String(roundingThreshold());
  const options = [...new Set([...USUAL_THRESHOLDS, now])].sort().map(x => [x, `${averageAsText(4 + +x)} → 5`]);
  const list = selectBox(
    [...options, ["own", "свой порог…"]],
    state.ownThreshold ? "own" : now,
    v => {
      if (v !== "own") {
        return saveThreshold(v);
      }
      state.ownThreshold = true;
      render();
      // список после выбора возвращает фокус на свою кнопку, поле берёт его следом
      setTimeout(() => {
        const field = ui.box.querySelector("input.threshold");
        if (field) {
          field.focus();
          field.select();
        }
      }, 0);
    },
    "Порог округления",
  );
  list.classList.add("tm", "wide");
  const save = e => {
    const value = parseThreshold(e.target.value);
    if (value) {
      return saveThreshold(value);
    }
    state.message = { bad: 1, t: "Не поняла порог. Напиши средний, с которого ставить пятёрку: от 4,01 до 4,99." };
    render();
  };
  return [
    el(
      "div",
      { className: "row", style: "flex-wrap:nowrap" },
      el("span", { style: "flex:1" }, "Округлять четвертные с"),
      list,
    ),
    state.ownThreshold &&
      el(
        "div",
        { className: "row", style: "flex-wrap:nowrap" },
        el("span", { style: "flex:1" }, "Пятёрка со среднего"),
        el("input", {
          type: "text",
          inputMode: "decimal",
          className: "tiny threshold",
          style: "width:72px",
          "aria-label": "Свой порог округления",
          value: averageAsText(4 + +now),
          onchange: save,
          onkeydown: e => e.key === "Enter" && e.target.blur(),
        }),
      ),
  ];
}

/** Когда кончается нынешний период: «2 четверть до 29.12». У классов бывает по-разному, тогда строк несколько. */
function periodEnds() {
  const periods = calendarClasses().map(currentPeriod);
  const ends = [...new Set(periods.map(p => `${p.name} до ${p.raw[1]}`))];
  const has = source => periods.some(p => p.source === source);
  const from = has("own") ? "есть твои даты" : has("default") ? "часть примерные" : "из МЭШ";
  return ends.length ? [...ends.slice(0, 3), from].join(", ") : "";
}

/** Строка раздела, которая открывает отдельный экран. */
const settingsLink = (title, now, label, onclick) =>
  el(
    "div",
    { className: "row", style: "flex-wrap:nowrap" },
    el("span", { style: "flex:1" }, title, now && el("div", { className: "s" }, now)),
    el("button", { className: "link", style: "flex:none", "aria-label": label, onclick }, "Изменить"),
  );

function lessonSettings() {
  const home = selectBox(
    [
      ["last", "последний класс"],
      ["day", "список уроков"],
    ],
    settings.get().homeView === "day" ? "day" : "last",
    v => {
      const o = settings.get();
      o.homeView = v;
      settings.set(o);
      render();
    },
    "Что открывать на перемене",
  );
  home.classList.add("tm", "wide");
  return [
    settingsCheckbox(!!state.absenceForAllLessons, "Н ставить сразу на все уроки этого класса за день", (o, v) => {
      state.absenceForAllLessons = o.both = v;
    }),
    el("div", { className: "row lh" }, el("span", { style: "flex:1" }, "На перемене открывать"), home),
  ];
}

function passClassesText() {
  const list = passClasses();
  const titles = classTitles(allMyClasses());
  return !list.length
    ? "нет, везде отметки"
    : list.length > 2
      ? `классов: ${list.length}`
      : list.map(l => classAndSubject(l, titles)).join(", ");
}

function quarterSettings() {
  const classes = allMyClasses();
  const given = classes.filter(l => minimumOf(l) > 0).length;
  return [
    roundingRow(),
    lowFinalRow(),
    settingsLink(
      "Минимумы отметок",
      state.yearClassesLoading
        ? "собираю классы…"
        : classes.length > 0 && (given ? `вписаны: ${given} из ${classes.length}` : "не вписаны"),
      "Изменить минимумы",
      () => openSettingsPage("minimums"),
    ),
    settingsLink("Предметы на зачёт", passClassesText(), "Изменить предметы на зачёт", () =>
      openSettingsPage("passes"),
    ),
    settingsLink("Даты и каникулы", periodEnds(), "Изменить даты", () => {
      const l = quarterClass();
      openSchoolCalendar(l ? currentPeriod(l).type.replace("m", "q") : "q");
      openSettingsPage(null);
    }),
  ];
}

function panelSettings() {
  const s = settings.get();
  return [
    settingsCheckbox(!s.nosync, "Держать здесь и в МЭШ один и тот же класс", (o, v) => {
      o.nosync = !v;
    }),
    settingsCheckbox(!s.nodock, "Панель сбоку, журнал МЭШ рядом, а не под ней", (o, v) => {
      o.nodock = !v;
      if (v) {
        delete o.pos;
      }
    }),
    CAN_ZOOM &&
      !s.nodock &&
      settingsCheckbox(!s.nofit, "Показывать журнал МЭШ целиком, но мельче", (o, v) => {
        o.nofit = !v;
      }),
    !s.nodock &&
      settingsCheckbox(!s.nomenu, "Прятать левое меню МЭШ, пока я открыт", (o, v) => {
        o.nomenu = !v;
      }),
    s.pos &&
      el(
        "button",
        {
          onclick: () => {
            const o = settings.get();
            delete o.pos;
            settings.set(o);
            render();
          },
        },
        "Вернуть панель на место",
      ),
  ];
}

function troubleSettings() {
  return [
    el("div", { className: "s" }, "Сначала загрузи уроки заново. Не помогло: скачай отчёт и пришли его файлом."),
    el(
      "button",
      {
        disabled: state.loading || state.busy,
        onclick: () => {
          state.tab = "les";
          loadDay(true);
        },
      },
      "Загрузить уроки заново",
    ),
    el(
      "div",
      { className: "row pair" },
      reportButton(),
      el(
        "button",
        { title: "Скопировать отчёт текстом", onclick: () => copyText(buildReport(), REPORT.copied) },
        "Скопировать",
      ),
    ),
    el("div", { className: "s" }, "Имена учеников и вход туда не попадают."),
    !FOR_SHARING && el("button", { className: "link", onclick: startRecording }, "Записать образец для Claude"),
  ];
}

/** Вкладка «Настройки». Разделы называются как вкладки: настройку ищут там, где видно её действие. */
function settingsCard() {
  if (state.calendarDraft && !state.calendarDraft.from) {
    return calendarPage(state.calendarDraft);
  }
  if (state.settingsPage) {
    return { paste: pasteMinimumsPage, passes: passClassesPage, minimums: minimumsPage }[state.settingsPage]();
  }
  const s = settings.get();
  return el(
    "div",
    { className: "set" },
    el("b", { className: "h2" }, "Настройки"),
    settingsSection(
      "lessons",
      "Уроки",
      state.absenceForAllLessons ? "Н на все уроки дня" : "Н на один урок",
      lessonSettings,
    ),
    settingsSection("quarter", "Итоги", `5 с ${averageAsText(4 + +roundingThreshold())}`, quarterSettings),
    settingsSection(
      "homework",
      "Домашнее задание",
      s.hwAuto && s.hwOk ? `забытое уйдёт само в ${autoSendTime()}` : "само не отправляется",
      () => [
        autoSendCard(),
        settingsCheckbox(!!s.showPhotos, "Сразу показывать присланные фото", (o, on) => {
          o.showPhotos = on;
        }),
      ],
    ),
    settingsSection("digital", "ЦДЗ", digitalSummary(), digitalSettingsCard),
    settingsSection("panel", "Панель", s.nodock ? "поверх журнала" : "сбоку от журнала", panelSettings),
    settingsSection("trouble", "Что-то не так?", "загрузить заново, отчёт", troubleSettings),
    el(
      "div",
      { className: "s" },
      `${APP_NAME} ${VERSION} `,
      // расширение из папки с сайта не обновляется, ссылка нужна только версии для Tampermonkey
      !CAN_ZOOM && el("a", { className: "link", href: UPDATE_PAGE, target: "_blank", rel: "noopener" }, "Обновить"),
    ),
  );
}

// ===== src/page/panel/lesson-list.js =====
/**
 * Детали списка учеников: сокращение имён, столбцы, выбор вида работы.
 */

// «Журавлева Е.» и «Журавлёва С.» различимы, а «Журавлев…» — нет: если не влезает, сокращаем имя, не фамилию
// Имена в списке — все в одном виде: либо у всех полностью, либо у всех «Фамилия И.». Полностью — только если совпали и фамилия, и буква.
// Исключение — строка с лишним значком (точка, другой столбец): если имя в ней не влезло, сокращаем только её
const shortName = n => {
  const [f, ...im] = n.split(/\s+/);
  return im.length ? f + " " + im.map(x => x[0] + ".").join("") : f;
};

const nameRoom = extra =>
  15 + Math.floor((panelWidth() - PANEL_WIDTH) / 7.8) - (extra ? 1 + Math.min(extra, 3) * 2 : 0);

function nameFormatter(names, extra) {
  const room = nameRoom(extra);
  if (names.every(n => n.length <= room)) {
    return n => n;
  }
  const cnt = {};
  for (const n of names) {
    cnt[shortName(n)] = (cnt[shortName(n)] || 0) + 1;
  }
  return n => (cnt[shortName(n)] > 1 ? n : shortName(n));
}

/** Открыть или закрыть полный список видов работ. */
const moreFormsButton = text =>
  el(
    "button",
    {
      className: "plus",
      "aria-label": "Добавить столбец",
      title: "Другой вид работы",
      "aria-expanded": String(!!state.formPickerOpen),
      onclick: () => {
        state.formPickerOpen = !state.formPickerOpen;
        render();
      },
    },
    state.formPickerOpen ? "×" : text,
  );

/** Столбцы урока. isTight — справа в строке стоит кнопка режима: предлагаем один вид, остальные под «ещё». */
function formColumns(L, q, mk, isTight) {
  const n = new Map();
  Object.values(mk)
    .flat()
    .forEach(m => {
      if (!m.until && /^[2-5]$/.test(m.v) && q.forms.some(f => f.id === m.form)) {
        n.set(m.form, (n.get(m.form) || 0) + 1);
      }
    });
  const ids = [...n.keys()];
  if (q.form && !n.has(q.form)) {
    ids.push(q.form);
  }
  if (!ids.length) {
    const wanted = wantedMark(L);
    return el(
      "div",
      { className: "cols ask" + (wanted ? " hot" : ""), role: "group", "aria-label": "Столбцы урока" },
      el("span", {}, isLessonLoaded(L.id) ? (wanted ? `За что ${wanted.g}?` : "За что?") : "Смотрю, что уже стоит…"),
      isLessonLoaded(L.id) && [
        suggestedForms(L, q.forms)
          .slice(0, isTight ? 1 : undefined)
          .map(f =>
            el(
              "button",
              { "aria-label": "Вид работы: " + f.name, title: f.name, onclick: () => setWorkForm(L, q, f.id) },
              f.name,
            ),
          ),
        moreFormsButton("ещё"),
      ],
    );
  }
  const shown = q.forms.filter(f => ids.includes(f.id));
  return el(
    "div",
    { className: "cols", role: "group", "aria-label": "Столбцы урока" },
    ids.map(id => {
      const f = q.forms.find(x => x.id === id);
      return el(
        "button",
        {
          className: id === q.form ? "sel" : "",
          "aria-pressed": String(id === q.form),
          "aria-label": `Столбец: ${f.name}`,
          title: `${f.name}. Отметок: ${n.get(id) || 0}`,
          onclick: () => setWorkForm(L, q, id),
        },
        (photoWarning(f) ? "📷 " : "") + shortFormName(f, shown),
      );
    }),
    moreFormsButton(icon("plus")),
  );
}

// Свой список видов работ: сначала те, что уже встречаются в журнале этого класса, отдельно — с загрузкой фото
function formPicker(L, q, mk) {
  const u = usedWorkForms(L);
  const now = new Set(
    Object.values(mk)
      .flat()
      .map(m => m.form),
  );
  if (q.form) {
    now.add(q.form);
  }
  const left = q.forms.filter(f => !now.has(f.id));
  const photo = left.filter(f => photoWarning(f));
  const free = left.filter(f => !photoWarning(f));
  const often = free
    .filter(f => u[f.id])
    .sort((a, c) => u[c.id].n - u[a.id].n)
    .slice(0, 6);
  const rest = free.filter(f => !often.includes(f));
  const part = (t, a) =>
    a.length > 0 &&
    el(
      "div",
      {},
      el("div", { className: "s" }, t),
      el(
        "div",
        { className: "cols" },
        a.map(f =>
          el(
            "button",
            {
              "aria-label": "Вид работы: " + f.name,
              onclick: () => {
                state.formPickerOpen = false;
                setWorkForm(L, q, f.id);
              },
            },
            f.name,
          ),
        ),
      ),
    );
  return el(
    "div",
    { className: "cal", role: "dialog", "aria-label": "Выбор вида работы" },
    part("Часто в этом классе", often),
    part(often.length ? "Остальные" : "Виды работ", rest),
    part("📷 Нужно загрузить фото работ", photo),
  );
}

// ===== src/page/panel/mascot.js =====
/**
 * Рисованный Журнальчик для пустых экранов. Своя графика, без внешних картинок.
 */

// Мордочка с иконки, маленькая
const mascotFace = () =>
  svgNode(
    "svg",
    { viewBox: "0 0 64 64", width: 34, height: 34, class: "face", "aria-hidden": "true" },
    svgNode("rect", { x: 10, y: 3, width: 50, height: 58, rx: 11, fill: "#fff" }),
    [15, 32, 49].map(y =>
      svgNode("rect", {
        x: 3,
        y: y - 3,
        width: 14,
        height: 6,
        rx: 3,
        fill: "#c9d8fb",
        stroke: "#1e3a8a",
        "stroke-width": 1.5,
      }),
    ),
    [28, 45].map(x => [
      svgNode("circle", { cx: x, cy: 25, r: 4.2, fill: "#1b2333" }),
      svgNode("circle", { cx: x + 1.4, cy: 23.6, r: 1.3, fill: "#fff" }),
      svgNode("ellipse", { cx: x + (x < 36 ? -4 : 4), cy: 33, rx: 4, ry: 2.4, fill: "#f9b4c6" }),
    ]),
    svgNode("path", {
      d: "M31 32q5.5 6 11 0",
      fill: "none",
      stroke: "#1b2333",
      "stroke-width": 2.8,
      "stroke-linecap": "round",
    }),
    svgNode("path", {
      d: "M27 47l5 5 11-11",
      fill: "none",
      stroke: "#15803d",
      "stroke-width": 4.5,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    }),
  );

/** Праздник, каникулы или выходной в этот день. Каникулы — только если они у всех классов. */
const occasionOn = day => {
  const holiday = holidayOn(day);
  return core.occasionOf(day, holiday && !holiday.classes ? holiday.range : null);
};

/** Линия рисунка с круглыми концами. */
const mascotLine = (d, w = 3.5, c = "#1b2333") =>
  svgNode("path", {
    d,
    fill: "none",
    stroke: c,
    "stroke-width": w,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
  });

/** Сам журнал: обложка, страница, лицо, строки с галочками. Без рук и ног. */
function mascotBody(mood) {
  const line = mascotLine;
  const eye = x =>
    mood === "sleep"
      ? line(`M${x - 5} 61q5 5 10 0`, 2.8)
      : mood === "rest"
        ? line(`M${x - 5} 63q5 -6 10 0`, 2.8)
        : svgNode(
            "g",
            { class: "eye" },
            svgNode("circle", { cx: x, cy: 61, r: 4.2, fill: "#1b2333" }),
            svgNode("circle", { cx: x + 1.4, cy: 59.6, r: 1.3, fill: "#fff" }),
          );
  const mouth =
    mood === "sleep"
      ? svgNode("ellipse", { cx: 102, cy: 71, rx: 3, ry: 2.4, fill: "#1b2333" })
      : mood === "oops"
        ? line("M96 73q6 -5 12 0", 2.8)
        : line("M95 69q7 7 14 0", 2.8);
  return [
    svgNode("rect", { x: 60, y: 22, width: 82, height: 106, rx: 11, fill: "#1d4ed8" }),
    svgNode("rect", { x: 70, y: 28, width: 66, height: 94, rx: 6, fill: "#fff" }),
    [40, 62, 84, 106].map(y => svgNode("rect", { x: 54, y, width: 15, height: 5, rx: 2.5, fill: "#b8c4da" })),
    [85, 119].map(cx => svgNode("ellipse", { cx, cy: 70, rx: 5, ry: 3, fill: "#fbcad4" })),
    eye(90),
    eye(114),
    mouth,
    [86, 98, 110].map((y, k) => [
      svgNode("rect", { x: 90, y, width: 38 - k * 6, height: 4.5, rx: 2.2, fill: "#dbe2ee" }),
      mood !== "sleep" &&
        svgNode("path", {
          d: `M77 ${y + 2}l3 3.4l5.4 -6.4`,
          class: "tick t" + k,
          fill: "none",
          stroke: "#15803d",
          "stroke-width": 3,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        }),
    ]),
  ];
}

/** Рисунок целиком. mood — настроение, day — день, по которому подбирается праздничный вид. */
function mascot(mood, day = today()) {
  const line = mascotLine;
  const occasion = occasionOn(day);
  const look = LOOKS[occasion.look] || {};
  return svgNode(
    "svg",
    { viewBox: "-30 -14 260 170", class: `buddy ${mood} ${occasion.look || ""}`, "aria-hidden": "true" },
    look.back && [
      svgNode("clipPath", { id: "look-frame" }, svgNode("rect", { x: -28, y: -12, width: 256, height: 159, rx: 22 })),
      svgNode("g", { "clip-path": "url(#look-frame)" }, look.back()),
    ],
    svgNode("ellipse", { cx: 100, cy: 147, rx: 46, ry: 5, fill: "#dfe6f3" }),
    line("M86 126v14M114 126v14", 5, "#1e3a8a"),
    line("M86 141h-7M114 141h7", 5, "#1e3a8a"),
    svgNode(
      "g",
      { class: "bob" },
      line("M62 88q-15 3 -17 17", 5, "#1e3a8a"),
      mascotBody(mood),
      look.head && look.head(),
      occasion.hat && santaHat(),
      mood === "rest"
        ? svgNode("g", {}, (look.right || cup)())
        : mood === "sleep"
          ? line("M142 90q10 5 9 17", 5, "#1e3a8a")
          : svgNode(
              "g",
              { class: "pen" },
              line("M142 86q13 -3 17 -15", 5, "#1e3a8a"),
              svgNode(
                "g",
                { transform: "rotate(28 160 62)" },
                svgNode("rect", { x: 156, y: 40, width: 9, height: 30, fill: "#f59e0b" }),
                svgNode("rect", { x: 156, y: 35, width: 9, height: 7, rx: 2, fill: "#f472b6" }),
                svgNode("path", { d: "M156 70h9l-4.5 10z", fill: "#fde8c8" }),
                svgNode("path", { d: "M159 76.6h3l-1.500 3.400z", fill: "#1b2333" }),
              ),
            ),
    ),
    look.front && look.front(),
    mood === "sleep" &&
      ["z", "z", "Z"].map((t, k) => {
        const e = svgNode("text", {
          x: 148 + k * 11,
          y: 52 - k * 13,
          class: "zz z" + k,
          fill: "#6b84c4",
          "font-size": 13 + k * 4,
          "font-weight": 700,
        });
        e.textContent = t;
        return e;
      }),
    mood === "oops" &&
      (() => {
        const e = svgNode("text", { x: 36, y: 56, fill: "#b45309", "font-size": 30, "font-weight": 700 });
        e.textContent = "?";
        return e;
      })(),
  );
}

const PHRASES = [
  "Листаю журнал…",
  "Раскладываю классы по местам…",
  "Точу карандаш…",
  "Проверяю, кто сегодня в списке…",
  "Ищу свободную клеточку…",
];

const startedAt = Date.now();
const waitingPhrase = () => PHRASES[Math.floor((Date.now() - startedAt) / 2600) % PHRASES.length];

/** Заголовок и первая фраза для дня без уроков. */
function freeDayText(day) {
  const { festival, vacation, weekend } = occasionOn(day);
  const now = day === today();
  const none = now ? "Сегодня уроков нет" : "В этот день уроков нет";
  const until = vacation && `${vacation.name} до ${vacation.to.split("-").reverse().slice(0, 2).join(".")}`;
  if (festival) {
    return [now ? festival.greeting : festival.name, until ? `${until}. ` : `${none}. `];
  }
  return until ? [until, ""] : [none, weekend ? "Выходной. " : ""];
}

// Что показать вместо списка, когда показывать ещё нечего
function emptyScene() {
  const hasRows = state.lessons.length || (state.tab === "day" && (state.clubs || []).length);
  if (!sessionEnded && hasRows && (!state.loading || state.softSwitch)) {
    return null;
  }
  const scene = (day, mood, t, s, ...btn) =>
    el(
      "div",
      { className: "scene", role: "status" },
      mascot(mood, day),
      el("b", {}, t),
      s && el("div", { className: "s" }, s),
      btn,
    );
  const pic = (...rest) => scene(today(), ...rest);
  const reload = t => el("button", { className: "go", onclick: () => location.reload() }, t);
  if (!isLoggedIn()) {
    return Date.now() - startedAt < 7000
      ? pic("work", "Просыпаюсь…", "Жду, пока загрузится МЭШ")
      : pic(
          "sleep",
          "Журнал ещё спит",
          "Не вижу твой вход. Войди в МЭШ, открой расписание или журнал, и я проснусь.",
          reload("Обновить страницу"),
        );
  }
  if (sessionEnded) {
    return pic(
      "sleep",
      "МЭШ просит войти заново",
      "Вход в МЭШ закончился, поэтому и сам журнал не открывается. Обнови страницу. Если появится окно входа, войди, " +
        "и продолжим с этого же места. Всё, что стоит в МЭШ, отложенные отметки и заготовки ДЗ на месте.",
      el(
        "div",
        { className: "row", style: "margin-top:8px;justify-content:center" },
        el(
          "button",
          {
            className: "go",
            onclick: () => {
              saveTabState();
              location.reload();
            },
          },
          "Обновить страницу",
        ),
        el("button", { onclick: resumeSession }, "Проверить ещё раз"),
      ),
    );
  }
  if (state.loading) {
    return pic("work", waitingPhrase(), "Смотрю расписание");
  }
  if (state.message && state.message.load) {
    return pic(
      "oops",
      "Не получилось загрузить уроки",
      "Причина внизу.",
      el(
        "button",
        {
          className: "go",
          onclick: () => {
            state.message = null;
            loadDay(true);
          },
        },
        "Попробовать ещё раз",
      ),
    );
  }
  if (state.day) {
    const [title, note] = freeDayText(state.day);
    return scene(
      state.day,
      "rest",
      title,
      `${note}${hasCup(state.day) ? "Можно выпить чаю" : "Можно отдохнуть"}. А если нужно что-то доделать:`,
      el(
        "div",
        { className: "row", style: "margin-top:8px;justify-content:center" },
        el("button", { onclick: () => stepDay(-1) }, "‹ Прошлые уроки"),
        el("button", { onclick: () => stepDay(1) }, "Следующие уроки ›"),
      ),
    );
  }
  return pic("work", waitingPhrase(), "Смотрю расписание");
}

// Рисунок не пересоздаём, пока настроение то же: иначе анимация дёргается
let keptScene = null;

function keepScene(n) {
  const a = n.querySelector(".buddy");
  const b = keptScene && keptScene.querySelector(".buddy");
  if (b && a && b.getAttribute("class") === a.getAttribute("class")) {
    a.replaceWith(b);
  }
  return (keptScene = n);
}

setInterval(() => {
  if (ui && (state.open || state.guestOpen) && !state.lessons.length && (state.loading || !isLoggedIn())) {
    render();
  }
}, 2600);

// ===== src/page/panel/mascot-looks.js =====
/**
 * Праздничные рисунки вокруг Журнальчика. Ключи — из core/occasions.js.
 *
 * У каждого до трёх слоёв: back — место вокруг, за Журнальчиком; head — на голове, качается вместе с ним;
 * front — перед ним, на земле или в левой руке; right — правая рука в день без уроков, без него — чашка чая. Поле рисунка: x от -30 до 230, y от -14 до 156, земля на 147,
 * голова на 22, левая рука держит предмет в точке (45, 105).
 */

const shape = (d, fill, more = {}) => svgNode("path", { d, fill, ...more });
const stroke = (d, color, width = 2.5) =>
  shape(d, "none", { stroke: color, "stroke-width": width, "stroke-linecap": "round", "stroke-linejoin": "round" });
const dot = (cx, cy, r, fill, more = {}) => svgNode("circle", { cx, cy, r, fill, ...more });
const oval = (cx, cy, rx, ry, fill, more = {}) => svgNode("ellipse", { cx, cy, rx, ry, fill, ...more });
const box = (x, y, width, height, fill, rx = 0) => svgNode("rect", { x, y, width, height, fill, rx });
const at = (x, y, scale, turn, ...kids) =>
  svgNode("g", { transform: `translate(${x} ${y}) rotate(${turn}) scale(${scale})` }, ...kids);

/** Подложка: мягкое пятно цвета, на котором стоит сцена. */
const backdrop = color => svgNode("rect", { x: -28, y: -12, width: 256, height: 159, rx: 22, fill: color });

const heart = (x, y, scale, fill, turn = 0) =>
  at(x, y, scale, turn, shape("M0 8C-14 -2 -9 -13 0 -6C9 -13 14 -2 0 8z", fill));

const star = (x, y, scale, fill) =>
  at(
    x,
    y,
    scale,
    0,
    shape("M0 -10L2.6 -3.4L9.5 -3.1L4.1 1.3L5.9 8.1L0 4.2L-5.900 8.1L-4.1 1.3L-9.5 -3.1L-2.6 -3.4z", fill),
  );

const snow = () =>
  [
    [-14, 14],
    [6, 44],
    [30, 6],
    [44, 62],
    [156, 12],
    [178, 24],
    [214, 8],
    [206, 52],
    [192, 82],
    [-18, 74],
  ].map(([x, y], k) => dot(x, y, k % 3 ? 2 : 2.8, "#fff", { class: "drift d" + (k % 3) }));

const snowdrift = () => shape("M-28 134Q20 122 66 134T150 132T228 130V147H-28z", "#fff");

const spruce = (x, y, scale, lights) =>
  at(
    x,
    y,
    scale,
    0,
    box(-4, -8, 8, 10, "#92602f"),
    ["M-27 -8L0 -40L27 -8z", "M-22 -28L0 -58L22 -28z", "M-16 -47L0 -74L16 -47z"].map(d => shape(d, "#15803d")),
    lights && [
      [
        [-14, -14],
        [4, -19],
        [15, -12],
        [-7, -33],
        [9, -36],
        [0, -53],
      ].map(([a, b], k) => dot(a, b, 2.9, ["#facc15", "#dc2626", "#60a5fa"][k % 3], { class: "twinkle d" + (k % 3) })),
      star(0, -76, 0.9, "#facc15"),
    ],
  );

const snowman = (x, y) =>
  at(
    x,
    y,
    1,
    0,
    [
      [-14, 18],
      [-39, 13],
      [-58, 10],
    ].map(([cy, r]) => dot(0, cy, r, "#fff", { stroke: "#b8c4da" })),
    stroke("M-12 -42L-25 -52M12 -42L25 -52", "#92602f"),
    [-4, 4].map(cx => dot(cx, -60, 1.5, "#1b2333")),
    shape("M0 -57L11 -55L0 -53.500z", "#f97316"),
    [-43, -36].map(cy => dot(0, cy, 1.6, "#1b2333")),
    shape("M-8 -67L-6 -80H6L8 -67z", "#dc2626"),
    box(-11, -69, 22, 4, "#b91c1c", 2),
  );

const sun = (x, y, r) => [
  svgNode(
    "g",
    { class: "twinkle" },
    [0, 45, 90, 135, 180, 225, 270, 315].map(a => at(x, y, 1, a, stroke(`M${r + 4} 0h6`, "#fbbf24", 3))),
  ),
  dot(x, y, r, "#fbbf24"),
];

const cloud = (x, y, scale) =>
  at(x, y, scale, 0, shape("M-18 6a8 8 0 0 1 3 -15a12 12 0 0 1 22 -3a9 9 0 0 1 9 18z", "#fff"));

const tulip = (x, y, fill, turn) =>
  at(
    x,
    y,
    1,
    turn,
    stroke("M0 0V-26", "#15803d"),
    shape("M0 -8Q9 -12 9 -22Q1 -18 0 -8", "#22a052"),
    shape("M-7 -40Q-9 -26 0 -25Q9 -26 7 -40L3.500 -35L0 -41L-3.500 -35z", fill),
  );

const carnation = (x, y, turn) =>
  at(
    x,
    y,
    1,
    turn,
    stroke("M0 0V-30", "#15803d"),
    shape("M-3.500 -30H3.500L2 -23H-2z", "#15803d"),
    shape("M0 -28L-9 -34L-6 -36L-9 -41L-4 -41L-2 -45L0 -42L3 -45L4 -41L9 -41L6 -36L9 -34z", "#dc2626"),
    stroke("M-4 -36L0 -31L4 -36M0 -40V-32", "#991b1b", 1.3),
  );

const balloon = (x, y, fill, k) =>
  svgNode(
    "g",
    { class: "sway d" + k },
    stroke(`M45 104Q${(x + 45) / 2 - 5} ${(y + 104) / 2} ${x} ${y + 17}`, "#8a93a6", 1.3),
    oval(x, y, 12, 15, fill),
    shape(`M${x - 3} ${y + 18}h6l-3 -4z`, fill),
    oval(x - 4, y - 5, 2.4, 4, "#ffffff88"),
  );

const leaf = (x, y, scale, fill, turn, k = 0) =>
  svgNode(
    "g",
    { class: "drift d" + k },
    at(
      x,
      y,
      scale,
      turn,
      shape("M0 -13L4 -6L11 -9L8 -1L13 4L4 5L0 9L-4 5L-13 4L-8 -1L-11 -9L-4 -6z", fill),
      stroke("M0 -7V15", "#7c4a1e", 1.5),
    ),
  );

const flower = (x, y, scale, petal) =>
  at(
    x,
    y,
    scale,
    0,
    [0, 72, 144, 216, 288].map(a => at(0, 0, 1, a, oval(0, -6, 4, 5.5, petal))),
    dot(0, 0, 3.4, "#facc15"),
  );

const bareTree = (x, y) =>
  stroke(
    `M${x} ${y}V${y - 62}M${x} ${y - 28}l-17 -19M${x} ${y - 36}l17 -21M${x} ${y - 52}l-10 -14M${x} ${y - 60}l9 -13`,
    "#92602f",
    4,
  );

const santaHat = () => [
  shape("M72 25q8 -25 36 -23q20 2 27 15q-13 -4 -10 8z", "#dc2626"),
  svgNode("rect", { x: 68, y: 20, width: 62, height: 10, rx: 5, fill: "#fff", stroke: "#b8c4da" }),
  dot(135, 20, 6.5, "#fff", { stroke: "#b8c4da" }),
];

/** Правая рука: протянута вперёд (предмет в точке 158, 95), поднята (160, 70) или опущена. */
const armOut = () => stroke("M142 88q12 1 16 7", "#1e3a8a", 5);
const armUp = () => stroke("M142 86q14 -2 18 -16", "#1e3a8a", 5);
const armDown = () => stroke("M142 90q10 5 9 17", "#1e3a8a", 5);
const waving = () => svgNode("g", { class: "wave" }, armUp());

const cup = () => [
  armOut(),
  box(153, 88, 20, 19, "#f59e0b", 4),
  stroke("M173 93q8 0 8 5t-8 5", "#f59e0b", 3),
  svgNode("g", { class: "steam" }, stroke("M159 82q-3 -4 0 -8t0 -8M167 82q-3 -4 0 -8t0 -8", "#b8c4da", 2.2)),
];

const sparkler = () => [
  armUp(),
  stroke("M160 72L166 40", "#8a93a6", 2),
  svgNode(
    "g",
    { class: "twinkle" },
    [0, 45, 90, 135, 180, 225, 270, 315].map(a => at(167, 36, 1, a, stroke("M4 0H11", "#f59e0b", 2.2))),
    dot(167, 36, 3.5, "#fde047"),
  ),
];

const candle = () => [
  armOut(),
  svgNode("circle", { cx: 163, cy: 62, r: 14, fill: "#fde68a", opacity: 0.45, class: "twinkle" }),
  box(159, 73, 9, 22, "#fff", 2),
  shape("M163.500 54Q171 64 163.500 71Q156 64 163.500 54z", "#f59e0b"),
  box(153, 94, 21, 4, "#facc15", 2),
];

const letter = () => [
  armOut(),
  at(
    170,
    88,
    1,
    8,
    svgNode("rect", {
      x: -17,
      y: -12,
      width: 34,
      height: 23,
      rx: 3,
      fill: "#fff",
      stroke: "#e58aa5",
      "stroke-width": 1.5,
    }),
    stroke("M-16 -10L0 2L16 -10", "#e58aa5", 1.5),
    heart(0, 1, 0.55, "#e11d48"),
  ),
];

const blossomBranch = () => [
  armUp(),
  stroke("M158 78Q168 58 164 40M165 58l12 -9M165 50l-9 -7", "#92602f", 2.5),
  [
    [164, 38],
    [178, 48],
    [155, 42],
    [170, 60],
  ].map(([x, y]) => flower(x, y, 0.65, "#fff")),
];

const paperBoat = () => [
  armOut(),
  shape("M168 86L156 76L168 62L180 76z", "#fff", { stroke: "#9db4dd" }),
  shape("M148 78L188 78L178 94H158z", "#dbe8fb", { stroke: "#9db4dd" }),
];

const iceCream = () => [
  armOut(),
  shape("M153 72H171L162 99z", "#e0a458"),
  stroke("M157 74L165 88M167 74L159 88", "#b97a33", 1.2),
  dot(162, 56, 8.5, "#fff7e6"),
  dot(156, 67, 8.5, "#f9a8c0"),
  dot(168, 67, 8.5, "#8b5a3c"),
];

const mushroomBasket = () => [
  armOut(),
  stroke("M152 104Q154 82 170 82Q186 82 188 104", "#92602f", 3),
  [
    [161, 0.9],
    [178, 0.9],
    [170, 1.1],
  ].map(([x, k]) =>
    at(x, 103, k, 0, box(-3, -9, 6, 10, "#fdf3e0", 2), shape("M-10 -7Q-8 -18 0 -18Q8 -18 10 -7z", "#b45309")),
  ),
  shape("M150 103H190L185 121H155z", "#d9a05b"),
  stroke("M152 109H188M154 115H186", "#b97a33", 1.5),
];

const LOOKS = {
  newyear: {
    right: sparkler,
    back: () => [backdrop("#dbe8fb"), snowdrift(), spruce(4, 142, 1.2, true), snow()],
  },
  christmas: {
    right: candle,
    back: () => [
      backdrop("#6a86c8"),
      snowdrift(),
      spruce(2, 142, 0.95),
      spruce(204, 140, 0.75),
      snow(),
      shape("M20 -9L23.500 7L38 10.500L23.500 14L20 38L16.500 14L2 10.500L16.500 7z", "#fde68a", { class: "twinkle" }),
    ],
    front: () => [
      // домик со светом в окне
      box(168, 118, 34, 27, "#a16207", 2),
      shape("M162 120L185 100L208 120z", "#fff"),
      box(179, 125, 12, 11, "#fde047", 1),
      stroke("M185 125v11M179 130.500h12", "#a16207", 1.5),
    ],
  },
  winter: {
    back: () => [backdrop("#dbe8fb"), snowdrift(), snow(), snowman(8, 143)],
    head: () => [
      shape("M70 26Q72 0 101 0Q130 0 132 26z", "#2563eb"),
      box(66, 19, 70, 11, "#93b4f5", 5.5),
      dot(101, -2, 6.5, "#93b4f5"),
    ],
  },
  valentine: {
    right: letter,
    back: () => [
      backdrop("#fde8ef"),
      [
        [2, 24, 1.1, -14, 0],
        [32, 56, 0.7, 10, 1],
        [-10, 76, 0.7, -8, 2],
        [178, 14, 0.9, 12, 1],
        [208, 40, 1.2, -10, 2],
        [200, 92, 0.7, 14, 0],
      ].map(([x, y, s, a, k]) => svgNode("g", { class: "sway d" + k }, heart(x, y, s, "#f9a8c0", a))),
    ],
    front: () => heart(34, 104, 2, "#e11d48", -8),
  },
  defender: {
    right: waving,
    back: () => [
      backdrop("#e3eef9"),
      cloud(6, 28, 1),
      cloud(206, 96, 0.8),
      svgNode(
        "g",
        { class: "sway" },
        stroke("M196 14Q216 4 226 -4M190 22Q206 18 222 10", "#fff", 3),
        at(180, 22, 1.1, 24, shape("M-20 0L16 -12L6 10L0 3z", "#64748b"), shape("M-20 0L16 -12L0 3z", "#94a3b8")),
      ),
    ],
    head: () => [
      shape("M66 26L82 2Q104 -6 128 6L138 26z", "#4d6b3c"),
      shape("M66 26Q100 8 138 26z", "#5f8249"),
      star(101, 13, 0.75, "#dc2626"),
    ],
    front: () => [
      // кораблик на волнах
      shape("M-22 136H32L24 147H-14z", "#475569"),
      box(-6, 125, 22, 11, "#94a3b8", 2),
      box(4, 114, 5, 11, "#64748b"),
      stroke("M-26 148q5 -4 10 0t10 0t10 0t10 0t10 0t10 0", "#3b82f6", 3),
    ],
  },
  women: {
    right: waving,
    back: () => [
      backdrop("#fdf0f6"),
      sun(204, 16, 11),
      [
        [-8, 20],
        [24, 44],
        [212, 70],
        [206, 112],
      ].map(([x, y]) => flower(x, y, 0.8, "#f9c5dc")),
    ],
    head: () => [flower(78, 20, 1.2, "#f472b6"), flower(92, 15, 0.9, "#fbcfe8")],
    front: () => [
      tulip(39, 112, "#e11d48", -26),
      tulip(41, 110, "#f59e0b", -9),
      tulip(43, 112, "#d946ef", 9),
      shape("M24 95L56 95L44 128H37z", "#fff", { stroke: "#f3b6d1" }),
      stroke("M35 113h11", "#f472b6", 3.5),
    ],
  },
  may: {
    right: blossomBranch,
    back: () => [
      backdrop("#e6f4fd"),
      sun(204, 16, 12),
      cloud(172, 26, 0.7),
      shape("M-28 136Q50 122 110 134T228 130V147H-28z", "#a7dba0"),
      [186, 206].map((x, k) => flower(x, 136 - k * 3, 0.7, "#fff")),
    ],
    front: () => [balloon(-6, 42, "#ef4444", 0), balloon(20, 22, "#facc15", 1), balloon(44, 44, "#3b82f6", 2)],
  },
  victory: {
    right: armDown,
    back: () => [
      backdrop("#6a86c8"),
      [
        [6, 20, "#facc15", 0],
        [-4, 74, "#ffd0d0", 1],
        [186, 14, "#e0f2ff", 2],
        [208, 60, "#facc15", 1],
      ].map(([x, y, color, k]) =>
        svgNode(
          "g",
          { class: "twinkle d" + k },
          [0, 45, 90, 135, 180, 225, 270, 315].map(a =>
            at(x, y, 1, a, stroke("M6 0H13", color), dot(18, 0, 1.6, color)),
          ),
        ),
      ),
    ],
    front: () => [carnation(40, 118, -24), carnation(43, 116, -4), carnation(46, 118, 16)],
  },
  unity: {
    right: waving,
    back: () => [
      backdrop("#fbeedd"),
      leaf(202, 20, 0.9, "#ea9a3e", 20, 1),
      leaf(208, 108, 0.8, "#d9622b", -24, 2),
      leaf(-12, 110, 0.8, "#ea9a3e", 14, 0),
      leaf(214, 66, 0.7, "#e0b13a", 40, 0),
    ],
    front: () => [
      stroke("M45 120V22", "#92602f", 3.5),
      [
        ["#fff", 24],
        ["#2563eb", 35],
        ["#dc2626", 46],
      ].map(([color, y]) => shape(`M43 ${y}q-14 -6 -28 0t-28 0v11q14 6 28 0t28 0z`, color)),
      dot(45, 20, 3, "#facc15"),
    ],
  },
  spring: {
    right: paperBoat,
    back: () => [
      backdrop("#e6f4fd"),
      sun(204, 16, 12),
      cloud(8, 22, 1),
      shape("M-28 134Q50 122 110 134T228 130V147H-28z", "#a7dba0"),
      // тающий сугроб и ручеёк
      oval(200, 140, 24, 8, "#fff"),
      stroke("M176 144q-10 -4 -18 0", "#60a5fa", 3),
    ],
    front: () =>
      [-14, 6, 26].map((x, k) =>
        at(
          x,
          146,
          1,
          k * 6 - 6,
          stroke("M0 0V-22q0 -8 8 -8", "#15803d"),
          shape("M0 0Q-9 -8 -7 -20Q0 -12 0 0", "#22a052"),
          shape("M8 -31Q0 -22 4 -16L8 -20L12 -16Q16 -22 8 -31", "#fff", { stroke: "#9db4dd" }),
        ),
      ),
  },
  summer: {
    right: iceCream,
    back: () => [
      backdrop("#dff3fd"),
      sun(200, 14, 13),
      cloud(10, 14, 0.9),
      box(-28, 86, 256, 40, "#38a7de"),
      stroke("M-14 98q6 -5 12 0t12 0M172 96q6 -5 12 0t12 0M192 110q6 -5 12 0t12 0", "#fff"),
      // парусник
      at(
        14,
        2,
        1,
        0,
        shape("M176 82H210L203 91H183z", "#92602f"),
        shape("M192 80V48L212 78z", "#fff"),
        shape("M189 80V56L175 78z", "#fca5a5"),
      ),
      shape("M-28 122Q50 112 110 122T228 118V147H-28z", "#f6dfa4"),
    ],
    head: () => [
      oval(101, 24, 53, 8, "#eab95a"),
      shape("M74 23Q76 -4 101 -4Q126 -4 128 23z", "#f2cb77"),
      shape("M74.500 17Q101 25 127.500 17L128 23Q101 31 74 23z", "#dc2626"),
    ],
    front: () => [
      // зонтик и мяч
      stroke("M18 144L8 74", "#92602f", 3),
      shape("M-28 84Q-20 50 5 52Q32 50 42 74Q24 70 8 75Q-10 74 -28 84z", "#ef4444"),
      shape("M-10 77Q-8 56 5 52Q18 54 24 72Q16 71 8 75Q0 73 -10 77z", "#fff"),
      dot(186, 138, 10, "#fff", { stroke: "#b8c4da" }),
      shape("M186 128a10 10 0 0 1 8.700 5L186 138z", "#ef4444"),
      shape("M194.700 143a10 10 0 0 1 -8.700 5V138z", "#3b82f6"),
      shape("M177.300 143a10 10 0 0 1 0 -10L186 138z", "#facc15"),
    ],
  },
  autumn: {
    right: mushroomBasket,
    back: () => [
      backdrop("#fbeedd"),
      shape("M-28 136Q50 126 110 136T228 132V147H-28z", "#e9c58b"),
      bareTree(8, 142),
      [
        [-9, 92, 0.7, "#ea9a3e", 10, 0],
        [26, 82, 0.7, "#d9622b", -20, 1],
        [0, 70, 0.7, "#e0b13a", 30, 2],
        [18, 64, 0.6, "#ea9a3e", 0, 0],
        [186, 18, 0.9, "#d9622b", 24, 1],
        [210, 52, 0.8, "#e0b13a", -30, 2],
        [208, 98, 0.7, "#ea9a3e", 44, 0],
      ].map(x => leaf(...x)),
    ],
    head: () => [
      leaf(84, 18, 0.9, "#d9622b", -28),
      leaf(118, 18, 0.9, "#ea9a3e", 26),
      leaf(101, 13, 1.1, "#e0b13a", 0),
    ],
    front: () => [
      leaf(178, 142, 0.8, "#d9622b", 70),
      leaf(200, 141, 0.9, "#ea9a3e", -60),
      leaf(34, 143, 0.7, "#e0b13a", 80),
    ],
  },
  weekend: {
    back: () => [
      backdrop("#f3efe6"),
      // окно и цветок
      box(-14, 8, 48, 52, "#fff", 4),
      box(-10, 12, 40, 44, "#bfe0f7", 2),
      dot(21, 23, 6, "#fbbf24"),
      stroke("M10 12V56M-10 34H30", "#fff", 3),
      shape("M190 122H214L210 146H194z", "#d97745"),
      [
        "M202 122Q184 108 188 90Q202 100 202 122",
        "M202 122Q220 108 216 88Q202 98 202 122",
        "M202 122Q194 98 202 78Q210 98 202 122",
      ].map((d, k) => shape(d, k === 2 ? "#22a052" : "#15803d")),
    ],
    front: () => [
      // кот на коврике
      oval(12, 147, 40, 5, "#c7b8e8"),
      stroke("M38 140q13 -1 9 -15", "#d9812e", 6),
      oval(16, 133, 26, 13, "#f0a04b"),
      stroke("M18 121v8M26 122v7", "#d9812e", 3),
      dot(-6, 126, 11.5, "#f0a04b"),
      shape("M-17 122L-15 108L-7 115zM5 122L4 108L-4 115z", "#f0a04b"),
      stroke("M-12.500 126q2.500 2.500 5 0M-4 126q2.500 2.500 5 0", "#1b2333", 1.7),
      shape("M-7.500 129.500h4l-2 2z", "#e11d48"),
    ],
  },
};

/** Есть ли в этот день в руке чашка: от этого зависит подпись. */
const hasCup = day => !(LOOKS[occasionOn(day).look] || {}).right;

// ===== src/page/panel/mascot-hammock.js =====
/**
 * Журнальчик в гамаке: на «Делах», когда всё сделано. Вокруг то время года, что и за окном.
 */

/** Ель: ствол, лапы, снег на лапах. */
const snowyPine = x => [
  box(x - 5, 40, 10, 106, "#8a5a36", 2),
  [
    [-16, 26, 30],
    [4, 30, 36],
    [26, 34, 42],
  ].map(([y, half, h]) => [
    shape(`M${x} ${y - 14}L${x + half} ${y + h - 14}Q${x} ${y + h - 6} ${x - half} ${y + h - 14}z`, "#2c8258"),
    shape(
      `M${x} ${y - 14}L${x + half * 0.5} ${y + h * 0.5 - 14}Q${x + half * 0.25} ${y + h * 0.4 - 14} ${x} ${y + h * 0.55 - 14}` +
        `Q${x - half * 0.25} ${y + h * 0.4 - 14} ${x - half * 0.5} ${y + h * 0.5 - 14}z`,
      "#fff",
    ),
  ]),
];

/** Лиственное дерево; colors — три цвета кроны, blossom — цвет цветков, если цветёт. */
const roundTree = (x, side, colors, blossom) => [
  shape(`M${x - 7} 146Q${x - 4} 90 ${x - 5} 20H${x + 5}Q${x + 4} 90 ${x + 8} 146z`, "#a87447"),
  dot(x, 2, 31, colors[0]),
  dot(x - 19 * side, 18, 20, colors[1]),
  dot(x + 18 * side, 20, 19, colors[2]),
  blossom &&
    [
      [-20, 6],
      [-8, 24],
      [6, 2],
      [16, 22],
      [-26, 24],
      [22, 8],
    ].map(([dx, dy]) => dot(x + dx, dy, 3.4, blossom)),
];

/** Что вокруг и из чего гамак: cloth — полотно, edge — кайма, stripes — полосы. */
const HAMMOCK_SEASONS = {
  winter: {
    back: () => [
      backdrop("#dce9f8"),
      shape("M-28 122Q30 106 90 120T228 114V147H-28z", "#eef4fc"),
      snowyPine(-2),
      snowyPine(202),
      snow(),
      shape("M-28 138Q20 128 70 137T160 135T228 133V147H-28z", "#fff"),
    ],
    shadow: "#d5e1f1",
    cloth: "#c8323c",
    edge: "#a3222c",
    stripes: "#f6d9b8",
  },
  spring: {
    back: () => [
      backdrop("#e6f5fb"),
      sun(100, 6, 10),
      cloud(52, 24, 0.7),
      shape("M-28 134Q40 124 100 132T228 130V147H-28z", "#bfe3b0"),
      roundTree(-4, 1, ["#7cc47a", "#95d28f", "#69b56b"], "#f7b6cf"),
      roundTree(204, -1, ["#7cc47a", "#95d28f", "#69b56b"], "#f7b6cf"),
    ],
    shadow: "#a5d297",
    cloth: "#8b7be0",
    edge: "#6d5cc8",
    stripes: "#e4dffb",
  },
  summer: {
    back: () => [
      backdrop("#e3f3fd"),
      sun(100, 6, 11),
      cloud(52, 26, 0.7),
      cloud(146, 22, 0.6),
      shape("M-28 134Q40 124 100 132T228 130V147H-28z", "#b9e0ad"),
      roundTree(-4, 1, ["#2f9e57", "#3bb068", "#268a4a"]),
      roundTree(204, -1, ["#2f9e57", "#3bb068", "#268a4a"]),
    ],
    shadow: "#9fcf92",
    cloth: "#f0a63a",
    edge: "#d98a2b",
    stripes: "#fff1d6",
  },
  autumn: {
    back: () => [
      backdrop("#fbeedd"),
      cloud(60, 12, 0.8),
      shape("M-28 134Q40 124 100 132T228 130V147H-28z", "#e9c58b"),
      roundTree(-4, 1, ["#ea9a3e", "#e0b13a", "#d9622b"]),
      roundTree(204, -1, ["#d9622b", "#ea9a3e", "#e0b13a"]),
      leaf(54, 140, 0.7, "#d9622b", 70),
      leaf(150, 141, 0.7, "#e0b13a", -60),
      leaf(48, 52, 0.6, "#ea9a3e", 30, 1),
    ],
    shadow: "#d9b071",
    cloth: "#3f8f8a",
    edge: "#2d716d",
    stripes: "#dff0ee",
  },
};

const seasonOf = day => ["winter", "spring", "summer", "autumn"][Math.floor((+day.slice(5, 7) % 12) / 3)];

/** Шапка с помпоном для зимних дней без праздника. */
const woolHat = () => [
  shape("M66 26Q68 -8 101 -8Q134 -8 136 26z", "#c8323c"),
  svgNode("rect", { x: 62, y: 20, width: 78, height: 11, rx: 5.5, fill: "#fff", stroke: "#dbe2ee" }),
  dot(101, -9, 7, "#fff", { stroke: "#dbe2ee" }),
];

function mascotInHammock(day = today()) {
  const name = seasonOf(day);
  const season = HAMMOCK_SEASONS[name];
  const limb = d => mascotLine(d, 5.5, "#1e3a8a");
  const head = occasionOn(day).hat ? santaHat() : name === "winter" ? woolHat() : null;
  return svgNode(
    "svg",
    { viewBox: "-30 -14 260 170", class: "buddy hammock", "aria-hidden": "true" },
    svgNode("clipPath", { id: "hammock-frame" }, svgNode("rect", { x: -28, y: -12, width: 256, height: 159, rx: 22 })),
    svgNode("g", { "clip-path": "url(#hammock-frame)" }, season.back()),
    oval(100, 139, 50, 4, season.shadow),
    svgNode(
      "g",
      { class: "swing" },
      // верёвки и дальний край гамака
      stroke("M0 58L36 80M0 58L30 92M200 58L164 80M200 58L170 92", "#8a5a36", 2),
      shape("M34 78Q100 104 166 78L170 92H30z", season.edge),
      // ноги лежат на краю
      limb("M80 104Q70 86 56 82"),
      limb("M90 104Q84 80 68 76"),
      // ботинки носками вверх
      shape("M50 86Q44 72 47 66Q54 62 57 69L61 82z", "#1e3a8a"),
      shape("M62 80Q56 66 59 60Q66 56 69 63L73 76z", "#1e3a8a"),
      at(
        120,
        66,
        0.8,
        20,
        svgNode(
          "g",
          { transform: "translate(-101 -75)" },
          limb("M64 68Q34 58 44 42Q52 32 66 30M138 68Q168 58 158 42Q150 32 136 30"), // руки под головой
          mascotBody("rest"),
          head,
        ),
      ),
      // ближний край накрывает его, как плед
      shape("M28 84Q100 106 172 84Q158 120 100 123Q42 120 28 84z", season.cloth),
      stroke(
        "M50 92Q56 108 68 117M74 96Q78 112 84 121M100 98V122M126 96Q122 112 116 121M150 92Q144 108 132 117",
        season.stripes,
        2.5,
      ),
      stroke("M28 84Q100 106 172 84", season.edge, 4),
    ),
  );
}

// ===== src/page/panel/diagnostics.js =====
/**
 * Отчёт для разработчика («Скопировать диагностику»). Без ключей входа и имён.
 */

/** Собрать отчёт. */
const buildReport = () => {
  const l = lessonById(state.selectedLessonId);
  return JSON.stringify(
    {
      version: VERSION,
      mesh_menu: siteMenu.note,
      mesh_refresh: {
        note: meshRefresh.note,
        failures: meshRefresh.failures,
        reads: [...new Set(meshRefresh.reads.map(p => p.replace(/\d{3,}/g, "N")))],
      },
      slow_checks: slowChecks,
      site_changes: siteChanges.log,
      requests: recording || [],
      session_end: sessionEndInfo,
      load_ms: loadTimes,
      given_lessons: givenLessonsNote,
      moved_marks: movedMarksNote,
      pages: Object.fromEntries(pageNotes),
      schedule_sources: Object.fromEntries(scheduleSources),
      homework_sources: Object.fromEntries(homeworkSources),
      homework_addresses: [...homeworkAddresses],
      works: { ...worksNotes, place: settings.get().filePlace || null, tries: fileTries },
      digital: digitalNotes,
      photo_registry: { ...registryNotes, ...registryAccess() },
      word_marks: settings.get().wordMarks || null,
      site_marks_requests: [...siteMarksRequests.values()].slice(0, 8),
      hw_hours: settings.get().hwHours || null, // когда МЭШ ещё давал и уже не давал менять ДЗ на завтра
      hw_sample: settings.get().hwSample || null,
      clubs: clubNotes,
      lesson_types: { seen: [...lessonTypesSeen], learned: settings.get().lessonFormats || {}, unread: unreadFormats },
      final_sample: settings.get().finSample || null,
      actions_form: learningForm
        ? { rows: [...learningForm.rows.keys()], pupil: !!learningForm.who, save: !!learningForm.save }
        : null,
      actions_requests: learningRequests,
      survey: {
        requests: surveyRequests,
        // уроков за период и «Н» по ученикам, без имён и номеров
        attendance: Object.values(surveys).map(
          d => d.attendance && { held: d.attendance.held, missed: Object.values(d.attendance.missed) },
        ),
      },
      profile_keys: profileKeys,
      attach_field: settings.get().attKey || null,
      nohw_sample: settings.get().nohwTpl ? redact(settings.get().nohwTpl) : null,
      journal: {
        open: meshClass,
        url: location.pathname + location.search + location.hash,
        template: settings.get().jurl || null,
        known: Object.keys(settings.get().jmap || {}).length,
      },
      finals: {
        debt: debtSample,
        read: finalsInfo,
        words: [...finalMarks.values()].filter(f => /[а-яa-z]/i.test(f.v)).length,
        example: finalSample,
        count: finalMarks.size,
        off: finalsUnavailable,
        set_by_us: settings.get().finSet || null,
      },
      screen: {
        w: innerWidth,
        k: zoomFactor,
        want: requestedZoom,
        docked: dockedWidth,
        body: document.body.clientWidth,
        content: document.body.scrollWidth,
      },
      attestation: attestationSamples,
      fixation: { mesh: Object.fromEntries(fixedClasses), refused: settings.get().lockedFinals || [] },
      attestation_known: { ...attestationNotes, ...savedAttestation() },
      periods: {
        used: l ? { ...currentPeriod(l), raw: undefined } : null,
        found: Object.fromEntries(Object.entries(meshPeriods).slice(0, 6)),
        tried: [...periodsRequested].length,
      },
      last_error: lastFailure,
      forms: l
        ? (state.forms[workFormsKey(l)] || []).map(f => ({ id: f.id, name: f.name, gs: f.gs, src: f.src }))
        : null,
      forms_used: l ? usedWorkForms(l) : null,
      lesson: l ? redact(l.raw) : null,
      theme_seen_in: l && l.theme ? findThemeOccurrences(l.theme) : null,
      theme_sources: themeDiagnostics(l),
      site_flags: scheduleFlags,
      lesson_by_group: l && l.raw2 ? redact(l.raw2) : null,
    },
    null,
    1,
  );
};

/** Отчёт файлом: он длинный, и мессенджеры режут такой текст на десяток сообщений. */
function saveReport() {
  const now = new Date();
  const time = `${pad2(now.getDate())}.${pad2(now.getMonth() + 1)}_${pad2(now.getHours())}-${pad2(now.getMinutes())}`;
  const name = `Журнальчик_отчёт_${time}.txt`;
  saveToDisk(new Blob([buildReport()], { type: "text/plain;charset=utf-8" }), name);
  state.message = { t: `✓ ${name} — в «Загрузках». ${REPORT.saved}` };
  render();
}

const reportButton = () => el("button", { onclick: saveReport }, "Скачать отчёт");

// Без токена, имён и учеников: где вообще в данных сайта встречаются темы
function themeDiagnostics(l) {
  if (!l) {
    return null;
  }
  const src = [];
  for (const { url, d } of seenResponses) {
    let ex = null;
    let n = 0;
    walkObjects(d, o => {
      if (themeIdIn(o)) {
        n++;
        ex = ex || o;
      }
    });
    if (n) {
      src.push({ url: redactUrl(url), count: n, example: redact(ex) });
    }
  }
  return {
    marks_today: (seenMarksByLesson[l.id] || []).map(m => ({
      theme: themeIdIn(m),
      form: m.control_form_id,
      date: m.date,
      deleted: m.deleted_by != null,
    })),
    choices: themeChoices(l),
    sources: src.slice(0, 15),
  };
}

/** Начать запись образца. */
const startRecording = () => {
  recording = [];
  planVersion++;
  state.plan = null;
  state.message = null;
  state.tab = "les";
  render();
};

const recordingCard = () =>
  el(
    "div",
    { className: "card" },
    el("b", {}, `Идёт запись: ${recording.length}`),
    el(
      "div",
      { className: "s" },
      "Сделай в самом МЭШ то, что и так нужно: задай одно ДЗ. Потом скачай отчёт. Ключ входа и имена в отчёт не попадают.",
    ),
    recording.length > 0 && el("pre", {}, JSON.stringify(recording, null, 1)),
    el(
      "div",
      { className: "row" },
      el(
        "button",
        {
          className: "go",
          disabled: !recording.length,
          onclick: saveReport,
        },
        "Скачать отчёт",
      ),
      el(
        "button",
        {
          onclick: () => {
            recording = null;
            render();
          },
        },
        "Закончить запись",
      ),
    ),
  );

// ===== src/page/panel/top-bar.js =====
/**
 * Верхняя строка панели: день, урок, календарь, лента дней.
 */

/** Открытый урок. Нажатие возвращает к списку уроков дня. */
function lessonButton() {
  const l = lessonById(state.selectedLessonId) || (state.goingTo ? null : state.lessons[0]);
  if (!l) {
    // идём к другому классу: называем его, а не прежний
    const name = (core.classOf(state.goingTo) || state.goingTo).toUpperCase();
    return el(
      "button",
      { className: "les", disabled: true },
      el("b", {}, name),
      el("span", { className: "one" }, "открываю…"),
    );
  }
  return el(
    "button",
    {
      className: "les" + (l.sub ? " sub" : ""),
      "data-lesson": l.id,
      "aria-label": `К списку уроков. Открыт ${l.group}, ${dayName(viewedDay())}, ${l.begin}`,
      title: `${l.group}, ${l.begin}. Нажми, чтобы вернуться к списку уроков`,
      disabled: state.busy,
      onclick: () => setTab("day"),
    },
    el("small", { "aria-hidden": "true" }, "←"),
    el("b", {}, `${core.nth(state.lessons, l)} · ${(core.classOf(l.group) || l.group).toUpperCase()}`),
    formatTag(l),
    lessonTag(l) ? el("em", { title: lessonTag(l) }, lessonTag(l)) : el("span", { className: "one" }, subjectTitle(l)),
  );
}

/** Содержимое верхней строки. tab — вкладка, plan — предпросмотр команды, lesson — выбранный урок. */
function topBar(tab, plan, lesson) {
  const inLesson = (tab === "les" || !!plan) && state.lessons.length > 0;
  const club = !plan && openedClub();
  if (club) {
    return [clubHead(club), state.calendarMonth && calendarCard()].filter(Boolean);
  }
  const blocked = state.loading || state.busy || pendingClicks.size > 0;
  return [
    isLoggedIn() &&
      el(
        "div",
        { className: "nav" },
        !inLesson && daysBar(blocked),
        inLesson && lessonButton(),
        inLesson && lessonById(state.selectedLessonId) && dayStepper(lessonById(state.selectedLessonId)),
      ),
    state.calendarMonth && calendarCard(),
    tab === "les" && !plan && lesson && lessonSwitch(lesson),
    state.chosenDate > today() &&
      tab !== "les" &&
      el("div", { className: "s" }, "Этот день ещё не наступил, можно только смотреть."),
    inLesson && mismatchNotice(lesson),
  ].filter(Boolean);
}

// ===== src/page/panel/plan-card.js =====
/**
 * Предпросмотр команды: что именно будет сделано, вопросы к учителю, кнопка отправки.
 */

/** Одна строка плана: ученик и отметка. */
function planLine(p, l) {
  const one = l.cands.length === 1;
  const st = l.cands.find(c => c.id === l.pick);
  const have = st ? (state.marks[p.lesson.id] || {})[st.id] : null;
  return el(
    "div",
    {},
    el(
      "div",
      { className: "ln" },
      one
        ? el("span", {}, st.name)
        : selectBox(
            [["", `«${l.word}» — кто это?`], ...l.cands.map(c => [c.id, c.name])],
            l.pick,
            v => {
              l.pick = v ? +v : "";
              p.at = Date.now();
              render();
            },
            "Ученик",
          ),
      el("span", { className: "g" + (l.del ? " cut" : "") }, (l.del ? "убрать " : p.point ? "•" : "") + l.grade),
    ),
    l.fuzzy && el("div", { className: "s" }, `⚠ Ты написала «${l.word}». Проверь, тот ли это ученик.`),
    l.grade === "Н" &&
      !l.del &&
      st &&
      (absences[p.lesson.id] || {})[st.id] &&
      el("div", { className: "s" }, "Н уже стоит, второй раз не поставлю."),
    l.del &&
      l.grade === "Н" &&
      st &&
      isExcusedAbsence((absences[p.lesson.id] || {})[st.id]) &&
      el("div", { className: "msg warn" }, EXCUSED_WARNING),
    l.del &&
      st &&
      !p.wait &&
      !lessonsToWrite(p, l).length &&
      el("div", { className: "s" }, "На этом уроке такого нет, пропущу."),
    l.fid && l.grade !== "Н" && !p.wait && el("div", { className: "s" }, formOfLine(p, l).name),
    l.del &&
      !l.fid &&
      l.grade !== "Н" &&
      !p.wait &&
      markToRemove(p, l) &&
      el("div", { className: "s" }, "За: " + workFormName(p.lesson, markToRemove(p, l).form)),
    l.grade !== "Н" &&
      !l.del &&
      !p.wait &&
      have &&
      have.some(m => m.form === (l.fid || p.form)) &&
      el(
        "div",
        { className: "s" },
        `За этот вид уже стоит: ${have
          .filter(m => m.form === (l.fid || p.form))
          .map(m => m.v)
          .join(", ")}. Добавлю ещё одну.`,
      ),
  );
}

/** Надпись на кнопке отправки. */
function planButtonText(p, blocked) {
  const n = p.kind === "marks" ? p.lines.length : 0;
  return state.busy
    ? state.progressText || "Отправляю…"
    : blocked === "wait"
      ? "Проверяю…"
      : p.keep
        ? `Отложить: ${n}`
        : p.kind === "hw"
          ? isFutureDay()
            ? "Сохранить заготовку"
            : "Задать в МЭШ"
          : p.kind === "nohw"
            ? "Отметить в МЭШ"
            : planPhotoWarning(p)
              ? "Поставить, фото загружу сама"
              : p.lines && p.lines.every(l => l.del)
                ? n > 1
                  ? `Убрать: ${n}`
                  : "Убрать"
                : p.lines && p.lines.some(l => l.del)
                  ? `Сохранить изменения: ${n}`
                  : (p.point ? "Поставить точку" : "Поставить") + (n > 1 ? `: ${n}` : "");
}

/** Карточка предпросмотра. blocked — ответ planBlocker(p). */
function planCard(p, blocked) {
  return el(
    "div",
    { className: "card" },
    el(
      "div",
      {},
      el("b", {}, (p.lessons || [p.lesson]).map(l => l.group).join(", ")),
      !p.lessons && lessonTag(p.lesson) && el("em", {}, lessonTag(p.lesson)),
      !p.lessons &&
        el(
          "div",
          { className: "s" },
          `${dayPhrase()}, ${core.nth(state.lessons, p.lesson)} урок, ${p.lesson.begin}–${p.lesson.end}` +
            (core.mins(p.lesson.begin) > minuteOfViewedDay() ? " · урок ещё не начался" : ""),
        ),
    ),
    p.kind === "nohw"
      ? el("div", {}, "Отметить «без домашнего задания»")
      : p.kind === "hw"
        ? el(
            "div",
            {},
            (p.lessons || [p.lesson]).map(l => {
              const st = homeworkOf(l);
              return el(
                "div",
                { className: "s" },
                `${(core.classOf(l.group) || l.group).toUpperCase()}: ` +
                  (st.p
                    ? "смотрю в МЭШ…"
                    : (st.items || []).length
                      ? "ДЗ уже задано, второе не отправлю"
                      : st.none
                        ? "сейчас «без ДЗ», заменю на задание"
                        : st.next
                          ? "на " + dayShort(st.next)
                          : "следующий урок не нашла"),
              );
            }),
            "ДЗ: " + p.text,
          )
        : p.lines.filter(l => !l.all).map(l => planLine(p, l)),
    p.many &&
      !p.wait &&
      el(
        "div",
        {},
        el(
          "div",
          { className: "ln" },
          el(
            "span",
            {},
            `${p.lines.some(l => !l.all) ? "Остальным" : "Всем"}, ${p.all === "Н" ? "у кого нет Н" : "кто на уроке"}: ${p.lines.filter(l => l.all).length}`,
          ),
          el("span", { className: "g" }, (p.point ? "•" : "") + p.all),
        ),
        el(
          "div",
          { className: "s" },
          p.lines
            .filter(l => l.all)
            .map(l => l.cands[0].name)
            .join(", "),
        ),
        p.away.length > 0 &&
          el(
            "div",
            { className: "s" },
            (p.all === "Н" ? "Н уже стоит: " : "Нет на уроке, пропускаю: ") + p.away.join(", "),
          ),
        p.have.length > 0 && el("div", { className: "s" }, `Уже стоит ${p.all}, пропускаю: ` + p.have.join(", ")),
      ),
    p.many &&
      !p.wait &&
      p.lines.some(l => l.fid) &&
      el(
        "div",
        { className: "s" },
        "Вид работы: " +
          formOfLine(
            p,
            p.lines.find(l => l.fid),
          ).name,
      ),
    p.until &&
      el(
        "div",
        { className: "row", style: "flex-wrap:nowrap" },
        el("span", { style: "flex:1" }, "Точка: не сдаст к этому дню, и отметка станет обычной"),
        dateBox(
          p.until,
          day => {
            if (choosePointDay(p.lesson.groupId, day)) {
              p.until = day;
              p.at = Date.now();
              render();
            }
          },
          "Срок точки",
        ),
      ),
    p.grades &&
      !p.wait &&
      planNeedsForm(p) &&
      p.forms.length > 0 &&
      selectBox(
        [
          ["", "Вид работы…"],
          ...[...p.forms]
            .sort((a, c) => !!photoWarning(a) - !!photoWarning(c))
            .map(f => [f.id, (photoWarning(f) ? "📷 " : "") + f.name]),
        ],
        p.form,
        v => {
          p.form = v ? +v : "";
          p.at = Date.now();
          render();
        },
        "Вид работы",
      ),
    p.grades &&
      !p.wait &&
      p.choices.length > 0 &&
      selectBox(
        [["", "Тема урока…"], ...p.choices.map(c => [c.t, c.label])],
        p.theme,
        v => {
          p.theme = v ? +v : "";
          p.at = Date.now();
          render();
        },
        "Тема урока",
      ),
    p.anyAbs &&
      !p.wait &&
      p.twin.length > 0 &&
      el(
        "label",
        { className: "row" },
        el("input", {
          type: "checkbox",
          checked: !!p.both,
          disabled: state.busy,
          onchange: e => {
            p.both = e.target.checked;
            p.at = Date.now();
            render();
          },
        }),
        "«Н» и на другие уроки класса в этот день: " + p.twin.map(l => l.begin).join(", "),
      ),
    p.killMark &&
      !p.wait &&
      el("div", { className: "msg warn" }, "Убранную отметку вернуть не получится, только поставить новую."),
    planPhotoWarning(p) && el("div", { className: "msg warn" }, planPhotoWarning(p)),
    blocked && blocked !== "wait" && el("div", { className: "msg bad" }, blocked),
    blocked &&
      blocked.includes("Записать образец") &&
      !recording &&
      el("button", { onclick: startRecording }, "Записать образец"),
    blocked && blocked.includes(REPORT.send) && reportButton(),
    el(
      "div",
      { className: "row", style: "flex-wrap:nowrap" },
      el(
        "button",
        { className: "go", style: "flex:1", disabled: state.busy || !!blocked, onclick: sendPlan },
        planButtonText(p, blocked),
      ),
      el(
        "button",
        {
          disabled: state.busy,
          onclick: () => {
            planVersion++;
            state.plan = null;
            setCommandText("");
            render();
          },
        },
        "Отмена",
      ),
    ),
  );
}

// ===== src/page/panel/lesson-tab.js =====
/**
 * Вкладка «Уроки», открытый урок: столбцы, список учеников с кнопками.
 */

/** На самой узкой панели длинные надписи режимов не помещаются. */
const isNarrowPanel = () => panelWidth() < 395;

/** Срок точки. */
function pointDayButton(L) {
  const day = pointDayOf(L.groupId);
  const box = dateBox(
    day,
    x => {
      choosePointDay(L.groupId, x) && render();
    },
    "Срок точки",
    null,
    day ? `до ${dayShort(day).replace(/^[^,]*, /, "")}` : "до…",
  );
  box.title = !day
    ? "Выбери, до какого дня можно сдать"
    : `Сдать можно до ${dayShort(day)}${day === nextLessonDay(L.groupId) ? ", это следующий урок" : ""}. Нажми, чтобы изменить`;
  return box;
}

/** «Поставить: 2»: отложенные этого урока уходят в МЭШ. */
const sendPostponedButton = (L, count) =>
  el(
    "button",
    {
      className: "go",
      "aria-label": "Поставить на этот урок",
      title: "Поставить отложенные на этот урок. Сначала покажу список",
      disabled: !isLessonLoaded(L.id) || state.busy || state.loading || pendingClicks.size > 0,
      onclick: () => planPostponed(L),
    },
    `Поставить: ${count}`,
  );

/** Что нужно включённому режиму: срок точки или отправка отложенных. Стоит справа от вида работы, где и «Поставить» на проверке. */
function modeAction(L) {
  const count = postponedFor(L).length;
  if (state.pointMode) {
    return pointDayButton(L);
  }
  if (state.postponeMode) {
    return count > 0 && !isFutureDay() ? sendPostponedButton(L, count) : null;
  }
  return sendPhotosButton(L);
}

/**
 * «• Точка» и «Отложить»: что делает нажатие на отметку, пока кнопка включена. Обе выключены — просто ставить.
 * Кнопки никогда не меняются местами и не превращаются в другие: рука помнит, где что.
 */
function modeButtons(L) {
  const count = postponedFor(L).length;
  const toggle = (key, other, text, label, title) =>
    el(
      "button",
      {
        className: "mode" + (state[key] ? " " + key : ""),
        "aria-pressed": String(!!state[key]),
        "aria-label": label,
        title,
        onclick: () => {
          state[key] = !state[key];
          state[other] = false;
          state.closingPoint = state.message = null;
          render();
          if (state.pointMode) {
            loadNextLessonDay(L.groupId).then(render, () => {});
          }
        },
      },
      text,
    );
  return [
    toggle(
      "pointMode",
      "postponeMode",
      "• Точка",
      "• Точка",
      "Предполагаемая отметка со сроком: не сдаст, и МЭШ сделает её обычной",
    ),
    toggle(
      "postponeMode",
      "pointMode",
      count && !state.postponeMode ? (isNarrowPanel() ? `Ждут: ${count}` : `Отложить · ${count}`) : "Отложить",
      "Отложить",
      count
        ? `Отложено: ${count}, в МЭШ ещё не ушло. Нажми, чтобы поставить или отложить ещё`
        : "Запомнить отметку здесь, в МЭШ не отправлять",
    ),
  ];
}

const HOLD_MS = 1500; // меньше нельзя: убрать отметку неторопливым нажатием — обычное дело
let holdTimer = null;

/** Удержание стоящей отметки — ещё одна такая же. Отпустили раньше или увели мышь — не считается. */
function startHold(e, s, g) {
  if (e.button > 0) {
    return;
  }
  const button = e.currentTarget;
  const { clientX: x, clientY: y } = e;
  const stop = () => {
    clearTimeout(holdTimer);
    button.classList.remove("hold");
    ["pointerup", "pointercancel"].forEach(t => removeEventListener(t, stop, true));
    removeEventListener("pointermove", moved, true);
  };
  const moved = m => Math.hypot(m.clientX - x, m.clientY - y) > 14 && stop();
  clearTimeout(holdTimer);
  button.style.setProperty("--hold", HOLD_MS + "ms");
  button.classList.add("hold");
  holdTimer = setTimeout(() => {
    stop();
    button.dataset.held = "1"; // отпускание после удержания — не нажатие
    markTipSeen("hold");
    toggleMark(s, g, false, true);
  }, HOLD_MS);
  ["pointerup", "pointercancel"].forEach(t => addEventListener(t, stop, true));
  addEventListener("pointermove", moved, true);
}

/** Кнопка 5, 4, 3, 2 или Н у ученика. here — его отметки в выбранном столбце. */
function markButton(L, s, g, here) {
  const q = state.lessonSetup && state.lessonSetup.lid === L.id ? state.lessonSetup : null;
  const qf = q && q.forms.find(f => f.id === q.form);
  const ab = (absences[L.id] || {})[s.id];
  const kn = isLessonLoaded(L.id);
  const same = g === "Н" ? [] : here.filter(m => m.v === String(g));
  const n = g === "Н" ? +!!ab : same.length;
  const said = same
    .map(m => m.comment)
    .filter(Boolean)
    .join("; ");
  const dotted = state.pointMode && g !== "Н" && !n;
  const canHold = n > 0 && g !== "Н" && !state.pointMode && !state.postponeMode;
  const kept =
    g === "Н" || !qf ? 0 : postponedFor(L).filter(x => x.sid === s.id && x.grade === g && x.form === qf.name).length;
  const w = pendingClicks.has(`${L.id}|${s.id}|${g}`);
  const wanted = wantedMark(L);
  const isAsked = !!wanted && wanted.sid === s.id && wanted.g === g;
  const up = g === "Н" && isExcusedAbsence(ab);
  return el(
    "button",
    {
      className:
        (n ? "sel" : "") +
        (g === "Н" ? " ab" : "") +
        (up ? " up" : "") +
        (kept || isAsked ? " kept" : "") +
        (dotted ? " dot" : "") +
        (said ? " noted" : "") +
        (w ? " wait" : ""),
      "aria-pressed": String(!!n),
      title:
        (said ? `Комментарий: ${said}\n` : "") +
        (isAsked
          ? "Ждёт: выбери над списком, за что отметка"
          : !kn
            ? "Ещё не загружено из МЭШ"
            : w
              ? "Сохраняю…"
              : up
                ? EXCUSED_WARNING
                : kept
                  ? n
                    ? "В МЭШ стоит, и ещё одна такая же отложена"
                    : "Отложена, в МЭШ её нет"
                  : n
                    ? "Стоит. Нажми, чтобы убрать, или держи, пока кнопка не зальётся: поставлю ещё одну такую же"
                    : "Нажми, чтобы поставить"),
      "aria-label": `${s.name}: ${g}`,
      disabled: !kn || state.busy || state.loading || (isFutureDay() && !(state.postponeMode && g !== "Н")),
      onclick: e => e.currentTarget.dataset.held || toggleMark(s, g),
      onpointerdown: e => canHold && startHold(e, s, g),
      oncontextmenu: e => canHold && e.preventDefault(),
    },
    !absences[L.id] && g === "Н"
      ? "?"
      : state.postponeMode && kept > 1
        ? `${g}×${kept}`
        : n > 1
          ? `${g}×${n}`
          : dotted
            ? [el("em", {}, "•"), String(g)]
            : String(g),
  );
}

/** Строка ученика. */
function pupilRow(L, s, no, name, photos, photoRow) {
  const q = state.lessonSetup && state.lessonSetup.lid === L.id ? state.lessonSetup : null;
  const mk = state.marks[L.id] || {};
  const ab = (absences[L.id] || {})[s.id];
  const col = q && q.form;
  const here = m => m.form === col && /^[2-5]$/.test(m.v);
  const ms = (mk[s.id] || []).filter(m => here(m) && !m.until);
  const other = (mk[s.id] || []).filter(m => !here(m) && !m.until);
  const dots = pointsOf(L, s.id);
  const closing = dots.find(p => p.id === state.closingPoint);
  const cq = (countsOf(L) || {}).by;
  const cn = cq ? (cq[s.id] || { n: 0 }).n : null;
  const mn = minimumOf(L);
  const moved = !closing && cq && cq[s.id] ? cq[s.id].moved : null;
  const row = el(
    "div",
    { className: "st" + (closing ? " closing" : "") },
    el("small", {}, String(no + 1)),
    closing
      ? el("span", { title: s.name }, name)
      : el(
          "button",
          {
            className: "nm" + (ab ? " off" : ""),
            title: `${s.name}. Нажми, чтобы написать комментарий к отметке`,
            "aria-label": `${s.name}: комментарий`,
            "aria-expanded": String(!!commentOpenFor(L, s.id)),
            onclick: () => toggleComment(L, s.id),
          },
          el("u", {}, name),
          icon("say", 16), // видно, пока мышь на строке
        ),
    movedEye(s, moved),
    dots.map(pointBadge),
    !closing &&
      other.length > 0 &&
      el(
        "i",
        {
          className: other.some(m => m.comment) ? "noted" : "",
          title:
            "Другие столбцы: " +
            other.map(m => `${workFormName(L, m.form)} — ${m.v}${m.comment ? ` (${m.comment})` : ""}`).join(", "),
        },
        (k =>
          (other.length > k ? "…" : "") +
          other
            .slice(-k)
            .map(m => m.v)
            .join(" "))(s.name.split(" ")[0].length > 9 ? 2 : 3),
      ),
    closing
      ? el("i", { className: "sdal" }, "сдал на")
      : finalCodeOf(s.id)
        ? el(
            "b",
            {
              className: "cnt fin",
              title: `${FINAL_CODE_NAMES[finalCodeOf(s.id)] || "Стоит: " + finalCodeOf(s.id)}. В минимум не идёт. Отметок за период: ${cn === null ? "?" : cn}`,
            },
            shortFinalCode(finalCodeOf(s.id)),
          )
        : cn !== null &&
          el(
            "b",
            {
              className: "cnt" + (mn && cn < mn && periodEndsSoon(L) && !excludedReason(L, s.id) ? " low" : ""),
              title:
                `Отметок за период (${currentPeriod(L).name}): ${cn}` +
                (mn ? `, минимум ${mn}` : "") +
                (excludedReason(L, s.id) ? ". Отмечено «Не считать»" : ""),
            },
            mn ? `${cn}/${mn}` : String(cn),
          ),
    !closing && photoRow && photoBadge(photos, photoRow),
    closing
      ? closingButtons(closing)
      : [5, 4, 3, 2, "Н"].map(g =>
          g !== "Н" && photoRow && (photos.isStrict || (photoRow.work && !photoRow.isDone))
            ? registryMarkButton(photos, photoRow, g)
            : markButton(L, s, g, ms),
        ),
  );
  return [row, commentRow(L, s), movedLine(s, moved)];
}

/** Пояснения к пометкам, которые есть в этом списке. Показывает инструкция. */
function lessonLegend(L) {
  const mn = minimumOf(L);
  const cq = (countsOf(L) || {}).by;
  const up = Object.values(absences[L.id] || {}).some(isExcusedAbsence);
  return el(
    "div",
    { className: "s legend" },
    el("span", {}, el("i", { className: "oth" }, "5"), "отметка в другом столбце"),
    cq &&
      el(
        "span",
        {},
        el("b", { className: "cnt" }, mn ? `3/${mn}` : "3"),
        (mn ? "отметок из минимума" : "отметок") +
          (q => ` за ${q.name.toLowerCase()}, ${q.raw[0]} – ${q.raw[1]}`)(currentPeriod(L)) +
          (mn ? ". Кому не хватает, покраснеет за две недели до конца" : ""),
      ),
    up && el("span", {}, el("b", { className: "lg" }, "Н"), "уважительная причина"),
    [
      ...new Set(
        studentsOfLesson(L.id)
          .map(x => finalCodeOf(x.id))
          .filter(Boolean),
      ),
    ].map(v =>
      el(
        "span",
        {},
        el("b", { className: "cnt fin" }, shortFinalCode(v)),
        `${(FINAL_CODE_NAMES[v] || "отметка за период").toLowerCase()}, в минимум не идёт`,
      ),
    ),
    studentsOfLesson(L.id).some(s => pointsOf(L, s.id).length) &&
      el("span", {}, el("b", { className: "lg d" }, "•2"), "точка: сдал — нажми на неё. В минимум и средний не идёт"),
    postponedFor(L).length > 0 && el("span", {}, el("b", { className: "lg k" }, "5"), "отложена, в МЭШ её нет"),
  );
}

/** Вкладка целиком. */
function lessonTab(L) {
  const kids = [];
  const mk = state.marks[L.id] || {};
  const q = state.lessonSetup && state.lessonSetup.lid === L.id ? state.lessonSetup : null;
  const qf = q && q.forms.find(f => f.id === q.form);
  if (isHomeworkOpen(L)) {
    return giveScreen(L);
  }
  if (isCheckOpen(L) && !L.given) {
    const parts = checkParts(L);
    return [parts ? checkScreen(L, parts) : nothingToCheck(L)];
  }
  const photoScreen = registryScreen(L);
  if (photoScreen) {
    return [photoScreen];
  }
  const photos = state.pointMode || state.postponeMode ? null : registryPart(L);
  const photoRows = photos ? new Map(registryRows(photos).map(r => [r.pupil.id, r])) : null;
  const kn = isLessonLoaded(L.id);
  const going = state.loading || readingNow.get(L.id) > 0;
  if (!kn && !going) {
    kids.push(
      el(
        "div",
        { className: "msg bad" },
        el(
          "div",
          {},
          "МЭШ не отдал отметки или Н этого урока. Что там стоит, я не знаю, поэтому нажимать пока нельзя.",
        ),
        el("button", { style: "margin-top:6px", onclick: () => reloadLesson(L.id) }, "Загрузить ещё раз"),
      ),
    );
  }
  kids.push(
    el(
      "div",
      { className: "set stick" },
      el(
        "div",
        { className: "formrow" },
        q && q.forms.length > 0
          ? formColumns(L, q, mk, !!modeAction(L))
          : el(
              "div",
              { className: "s" },
              q ? "МЭШ не отдал виды работ для этого предмета." : "Узнаю вид работы и тему…",
            ),
        modeAction(L),
      ),
      q && q.forms.length > 0 && state.formPickerOpen && formPicker(L, q, mk),
      q &&
        q.choices.length > 0 &&
        selectBox(
          [["", "Тема урока…"], ...q.choices.map(c => [c.t, c.label])],
          q.theme,
          v => {
            q.theme = v ? +v : "";
            if (v) {
              L.theme = +v;
              saveTheme(L.id, +v);
            }
            render();
          },
          "Тема для кнопок",
        ),
      registryBar(L, qf),
      el(
        "div",
        { className: "st all" },
        modeButtons(L),
        el("span", {}),
        el("i", { className: "noh" }, "всем"),
        [5, 4, 3, 2, "Н"].map(g =>
          el(
            "button",
            {
              "aria-label": `Всем: ${g}`,
              title:
                g === "Н"
                  ? "Подготовить Н всем, у кого её нет. Отправится после подтверждения"
                  : `Подготовить ${g} всем, у кого нет Н. Отправится после подтверждения`,
              disabled:
                !kn ||
                state.busy ||
                state.loading ||
                (isFutureDay() && !(state.postponeMode && g !== "Н")) ||
                pendingClicks.size > 0,
              onclick: () => {
                if (g === "Н") {
                  setCommandText("всем Н");
                  return onCommandInput(state.commandText, true);
                }
                if (photos && photos.isStrict) {
                  return askPhotosForAll(photos, g);
                }
                setCommandText(`${state.postponeMode ? "отложи " : ""}всем ${state.pointMode ? "точка " : ""}${g}`);
                onCommandInput(state.commandText, true);
              },
            },
            String(g),
          ),
        ),
      ),
    ),
  );
  const ros = studentsOfLesson(L.id);
  const oth = s =>
    (mk[s.id] || []).filter(m => !m.until && !(m.form === (q && q.form) && /^[2-5]$/.test(m.v))).length +
    pointsOf(L, s.id).length * 2;
  const names = ros.map(s => s.name);
  const nm = nameFormatter(names, photos ? 3 : 0);
  const tight = nameFormatter([...names, "x".repeat(99)], 3); // всегда «Фамилия И.»
  const nameIn = s => {
    const extra = Math.min(3, oth(s) + (photos ? 3 : 0));
    return nm(s.name).length > nameRoom(extra) ? tight(s.name) : nm(s.name);
  };
  kids.push(
    el(
      "div",
      {},
      state.students[L.groupId]
        ? ros.map((s, no) => pupilRow(L, s, no, nameIn(s), photos, photoRows && photoRows.get(s.id)))
        : el("div", { className: "s" }, "Загружаю список класса…"),
    ),
  );
  photos && kids.push(photosInRowButton(photos));
  return kids;
}

// ===== src/page/panel/messages.js =====
/**
 * Нижняя строка панели: что получилось, «Отменить», подсказка. На «Уроке» она есть всегда и одной высоты,
 * поэтому список учеников не сдвигается. Ошибки и длинные сообщения раскрываются над ней, поверх списка.
 */

/** Сколько символов помещается в строку. Длиннее — над строкой. */
const BRIEF_LENGTH = 48;

const isImportant = m => !!(m.bad || m.warn || m.ask || m.load || m.diag);
// «✓ …» говорит об одном ученике: имя видно, а хвост с видом работы можно и обрезать
const isBrief = m => !isImportant(m) && m.t.length <= (m.t.startsWith("✓ ") ? 90 : BRIEF_LENGTH);

let fadingMessage = null;
let fadeTimer = null;

/** Обычное сообщение гаснет само, чем длиннее, тем позже. Ошибка и вопрос остаются, пока их не закроют. */
function fadeMessage(m) {
  if (m === fadingMessage) {
    return;
  }
  clearTimeout(fadeTimer);
  fadingMessage = m;
  if (!m || isImportant(m)) {
    return;
  }
  fadeTimer = setTimeout(
    () => {
      if (state.message === m) {
        state.message = null;
        renderFoot();
      }
    },
    Math.max(4000, m.t.length * 75),
  );
}

/** Кнопки к сообщению: согласиться, повторить, скопировать диагностику. */
function messageButtons(m) {
  const close = () => {
    state.message = null;
    render();
  };
  return [
    m.ask && [
      el("button", { className: "on", onclick: m.ask.go }, m.ask.t),
      el("button", { onclick: close }, "Оставить"),
    ],
    m.load &&
      state.lessons.length > 0 &&
      el(
        "button",
        {
          disabled: state.busy || state.loading,
          onclick: () => {
            state.message = null;
            loadDay(true);
          },
        },
        "Попробовать ещё раз",
      ),
    m.diag && reportButton(),
  ]
    .flat()
    .filter(Boolean);
}

/** Сообщение над строкой. */
function messageBubble(m) {
  const buttons = messageButtons(m);
  return el(
    "div",
    { className: "bub msg" + (m.warn ? " warn" : m.bad ? " bad" : ""), role: m.bad ? "alert" : "status" },
    el(
      "div",
      { className: "bubt" },
      el("span", {}, m.t),
      el(
        "button",
        {
          className: "x",
          "aria-label": "Закрыть сообщение",
          onclick: () => {
            state.message = null;
            renderFoot();
          },
        },
        "×",
      ),
    ),
    buttons.length > 0 && el("div", { className: "row" }, buttons),
  );
}

/** Что написано в строке, когда говорить не о чем: сколько уже стоит на уроке. */
function lessonTotals(L) {
  if (!isLessonLoaded(L.id)) {
    return "";
  }
  const marks = Object.values(state.marks[L.id] || {}).flat().length;
  const away = Object.keys(absences[L.id] || {}).length;
  if (isFutureDay()) {
    return "День ещё не наступил, можно только смотреть";
  }
  const twin = state.lessons.some(x => x.groupId === L.groupId && x.id !== L.id);
  const later = postponedFor(L).length;
  return (
    `Отметок ${marks} · Н ${away}` +
    (later ? ` · отложено ${later}` : "") +
    (state.absenceForAllLessons && twin ? " (на все уроки дня)" : "")
  );
}

/** Нижняя строка целиком. L — открытый урок, если сейчас «Урок» со списком. */
function statusLine(L) {
  if (state.slowLoad) {
    return [
      el("span", { className: "say tip", role: "status" }, "МЭШ долго отвечает…"),
      state.softSwitch &&
        el("div", { className: "ftb" }, el("button", { className: "link", onclick: cancelDayLoad }, "Не ждать")),
    ];
  }
  const m = state.message;
  const brief = m && isBrief(m) ? m.t : "";
  const hint = !brief && !(m && !isBrief(m)) && currentTip(L);
  const un = L && undoForSelected();
  const buttons = [
    m && m.back && el("button", { className: "un short", "aria-label": "Вернуть", onclick: m.back }, "↶ Вернуть"),
    hint &&
      el(
        "button",
        {
          className: "link",
          onclick: () => {
            markTipSeen(hint);
            render();
          },
        },
        "Понятно",
      ),
    un &&
      el(
        "button",
        {
          disabled: state.busy || state.loading || pendingClicks.size > 0,
          onclick: undo,
          "aria-label": "Отменить последнее",
          title: "Твоё последнее действие на этом уроке: " + un.t,
          className: "un" + (brief || hint ? " short" : ""),
        },
        "↶" + (hint ? "" : " " + undoWord(un)),
      ),
    state.journalStale &&
      (L || (m && m.reload)) &&
      !recording &&
      el(
        "button",
        {
          className: "again",
          disabled: state.busy || pendingClicks.size > 0,
          onclick: () => {
            saveTabState();
            location.reload();
          },
          "aria-label": "Обновить журнал",
          title: "Показать новое в таблице МЭШ: страница перезагрузится",
        },
        "↻",
      ),
  ].filter(Boolean);
  const text = brief || (hint ? TIPS[hint] : L ? lessonTotals(L) : "");
  if (!text && !buttons.length) {
    return null;
  }
  return [
    el(
      "span",
      { className: "say" + (brief ? " ok" : hint ? " tip" : ""), role: brief ? "status" : "note", title: text },
      text,
    ),
    el("div", { className: "ftb" }, buttons),
  ];
}

// Последняя запись в МЭШ, о которой уже знаем: сообщение перерисовывается много раз
let seenChange = null;

/** Перерисовать только низ: список под рукой не трогаем. */
function renderFoot() {
  const m = state.message;
  if (m && m.reload && m !== seenChange) {
    seenChange = m;
    markJournalStale();
  }
  const L = state.tab === "les" && !state.plan && !state.helpTopic && !emptyScene() ? selectedLesson() : null;
  const line = statusLine(L);
  ui.foot.replaceChildren(...[m && !isBrief(m) && messageBubble(m), line].flat().filter(Boolean));
  ui.foot.classList.toggle("bare", !line && !L);
  ui.foot.hidden = !L && !line && !m;
  fadeMessage(m);
}

const selectedLesson = () => lessonById(state.selectedLessonId) || null;

// ===== src/page/panel/render.js =====
/**
 * Отрисовка. render() перестраивает панель по state целиком; поле команды не пересоздаётся.
 */

// Каждая задача — на своей подписанной вкладке
const TABS = [
  ["les", "Уроки"],
  ["per", "Итоги"],
  ["late", "Дела"],
];

/** Класс переходит с «Итогов» на «Урок» и обратно. Уходим с вкладки from на to. */
function rememberClass(from, to) {
  if (from === to) {
    return;
  }
  if (from === "per") {
    state.carriedClass = state.quarterShowAll ? null : quarterClass();
    state.quarterGroupId = null;
  }
  const L = lessonById(state.selectedLessonId);
  if (to === "per") {
    const l = state.carriedClass || (from === "les" && !catchUpNeeded ? L : null);
    state.quarterGroupId = l ? l.groupId : null;
    if (from === "les" || from === "day") {
      state.quarterShowAll = from === "day"; // из урока — к его классу, из списка уроков — к списку классов
    }
    state.carriedClass = null;
  }
}

/** Вкладка «Уроки» — это список дня ("day") и открытый из него урок ("les"). */
const onLessonsTab = () => state.tab === "les" || state.tab === "day";

/** Нажали «Уроки»: из урока — к списку дня, с других вкладок — туда, где были; с «Итогов» — к тому же классу. */
function openLessonsTab() {
  const back = (state.tab === "per" && !state.quarterShowAll) || !state.lessonsList ? "les" : "day";
  setTab(state.tab === "les" ? "day" : state.tab === "day" ? "day" : back);
}

/** Переключить вкладку. */
function setTab(t) {
  if (state.busy) {
    return;
  }
  if (t === "per" && state.tab === "per") {
    return openClassList();
  }
  if (state.plan) {
    planVersion++;
    state.plan = null;
    setCommandText("");
  }
  state.checkOpen = state.checkDone = state.viewer = null;
  const from = state.tab;
  rememberClass(from, t);
  if (onLessonsTab()) {
    state.lessonsList = from === "day";
  }
  state.tab = t;
  state.helpTopic = state.finalsConfirm = state.clubId = null;
  state.calendarMonth = null;
  state.formPickerOpen = false;
  state.closingPoint = state.countOpen = null;
  state.settingsPage = null;
  dropClassDraft();
  state.hint = null;
  if (state.message && !state.message.load) {
    state.message = null;
  }
  if (t === "les") {
    catchUp(); // до отрисовки, чтобы не мелькнул прежний класс
  }
  render();
  ui.box.querySelector(".bd").scrollTop = 0;
  if (t === "day") {
    Object.keys(lessonFacts).forEach(
      k => lessonFacts[k].loading || Date.now() - lessonFacts[k].at < 60000 || delete lessonFacts[k],
    );
    // задать ДЗ могли и в самом МЭШ: то, что читали больше десяти секунд назад, спросим снова
    Object.keys(homeworkInfo).forEach(
      k => homeworkInfo[k].p || Date.now() - homeworkInfo[k].at < 10000 || delete homeworkInfo[k],
    );
    loadDaySummary();
  }
  if (t === "late") {
    state.dealOpen = null;
    ensureQuarterDeals();
  }
  if (t === "per") {
    state.quarterShowAll || loadQuarterClass(quarterClass());
    loadMyClasses(true).then(() => state.tab === "per" && !state.quarterShowAll && loadQuarterClass(quarterClass()));
  }
}

/** Показать или спрятать панель. Если меняется масштаб вкладки, ждём его, чтобы всё сдвинулось одним кадром. */
function updatePanelVisibility() {
  if (panelVisible === isPanelWanted()) {
    if (showTimer) {
      clearTimeout(showTimer);
      showTimer = null;
    }
  } else if (!showTimer) {
    if (!zoomUnavailable && Math.abs(wantedZoom() - zoomFactor) > 0.005) {
      showTimer = setTimeout(() => {
        showTimer = null;
        panelVisible = isPanelWanted();
        render();
      }, 600);
    } else {
      panelVisible = isPanelWanted();
    }
  }
}

/** Кнопка у края экрана, когда панель свёрнута. due — уроки без ДЗ. */
function renderTabButton(due) {
  const tt = recording ? `запись ${recording.length}` : due.length ? `ДЗ ${due.length}` : "";
  if (ui.tab.dataset.t !== tt) {
    ui.tab.dataset.t = tt;
    ui.tab.setAttribute(
      "aria-label",
      "Открыть " + APP_NAME + (recording ? ", идёт запись" : due.length ? `, не задано ДЗ: ${due.length}` : ""),
    );
    ui.tab.title =
      (due.length && !recording ? `Не задано ДЗ: ${due.length}. ` : "") +
      "Открыть (Alt + M). Можно передвинуть вверх или вниз";
    ui.tab.replaceChildren(
      el(
        "span",
        { className: "pill" },
        mascotFace(),
        tt && el("span", { className: "bdg" }, tt),
        el("span", { className: "nm", "aria-hidden": "true" }, APP_NAME),
      ),
    );
  }
}

/** Перерисовать панель. */
function render(quiet) {
  if (!ui) {
    return;
  }
  updatePanelVisibility();
  const due =
    state.lessons.length && state.day === today()
      ? homeworkDue().filter(({ l }) => !isDealHidden("hw|" + l.groupId + "|" + today()))
      : [];
  ui.tab.hidden = panelVisible || !!showTimer; // панель вот-вот встанет, кнопке мелькать незачем
  ui.box.hidden = !panelVisible;
  ui.tab.className = "tab" + (due.length || recording ? " due" : "");
  dockPanel(0, quiet === true);
  renderTabButton(due);
  if (!isPanelWanted()) {
    return saveTabState();
  }
  ui.mic.replaceChildren(icon(state.micOn ? "stop" : "mic", 20));
  ui.mic.className = state.micOn ? "on" : "";
  ui.mic.disabled = ui.inp.disabled = state.busy;
  const L = lessonById(state.selectedLessonId);
  const p = state.plan;
  const kids = [];
  let sc = emptyScene();
  const t = state.tab;
  const onLes = t === "les" || !!p;
  const badge = { late: isLoggedIn() ? collectDeals().count : 0 };
  const isOpen = k => t === k || (k === "les" && t === "day");
  ui.tabs.hidden = !isLoggedIn();
  ui.title.hidden = isLoggedIn();
  ui.tabs.replaceChildren(
    ...TABS.map(([k, n]) =>
      el(
        "button",
        {
          role: "tab",
          "aria-selected": String(isOpen(k)),
          className: isOpen(k) ? "sel" : "",
          disabled: state.busy,
          onclick: () => (k === "les" ? openLessonsTab() : setTab(k)),
        },
        n,
        badge[k]
          ? el("i", { className: k === "late" && allPoints().some(isPointDueSoon) ? "hot" : "" }, String(badge[k]))
          : null,
      ),
    ),
  );
  if (t === "late" || t === "set" || t === "per") {
    sc = !isLoggedIn() || (t === "per" && sessionEnded) ? sc : null;
  }
  if (p && sessionEnded) {
    sc = null; // набранную команду не прячем
  }
  if (sc && sessionEnded && state.message && state.message.t.includes(SESSION_END_TEXT)) {
    state.message = null; // то же самое сказано на экране
  }
  ui.cmd.hidden = !!sc || !onLes || !state.commandOpen;
  ui.cb.hidden = !isLoggedIn() || !!sc;
  ui.cb.className = "gear" + (state.commandOpen && t === "les" ? " onn" : "");
  if (sc) {
    kids.push(keepScene(sc));
  }
  for (const e of [ui.view, ui.cmd]) {
    e.inert = !!(state.softSwitch && state.loading && t !== "per");
    e.classList.toggle("dim", e.inert);
  }
  ui.top.className = "set top";
  ui.top.hidden = !isLoggedIn() || t === "late" || t === "set" || (t === "per" && !p);
  ui.top.replaceChildren(...topBar(t, p, L));
  if (state.hint && !p) {
    kids.push(el("div", { className: "s" }, state.hint));
  }
  if (p) {
    kids.push(planCard(p, planBlocker(p)));
  }
  if (learningForm && !p) {
    kids.unshift(learningCard());
  }
  if (recording) {
    kids.push(recordingCard());
  }
  if (!p && t === "set") {
    kids.push(settingsCard());
  }
  if (!p && t === "late") {
    kids.push(todoTab());
  }
  if (!sc && !p && t === "day") {
    kids.push(openedClub() ? clubScreen(openedClub()) : dayCard());
  }
  if (!sc && !p && t === "per") {
    kids.push(...quarterTab());
  }
  if (L && !p && t === "les" && !sessionEnded) {
    kids.push(...lessonTab(L));
  }
  const help = !!state.helpTopic && !p;
  if (help) {
    kids.splice(0, kids.length, helpScreen());
    ui.top.hidden = ui.cmd.hidden = true;
  }
  ui.gear.className = "gear" + (t === "set" && !help ? " onn" : "");
  ui.help.className = "gear" + (help ? " onn" : "");
  ui.help.setAttribute("aria-expanded", String(help));
  renderFoot();
  // Пока печатают текст ДЗ, поле не трогаем
  const act = ui.root.activeElement;
  if (!(
    act &&
    (act.classList.contains("hwt") || act.classList.contains("keepf")) &&
    (t === "set" || t === "les" || t === "day" || help)
  )) {
    ui.view.replaceChildren(...kids.filter(Boolean));
  }
  refreshDropdown();
  renderPhoto();
  saveTabState();
}

// ===== src/page/boot.js =====
/**
 * Запуск и периодические проверки.
 */

/** Вход узнали: загружаем день. */
function onReady() {
  noteLoadTime("login");
  loadTeacherSettings();
  render();
  if (!state.lessons.length) {
    loadDay();
  }
}

const boot = () => {
  mount();
  // МЭШ при загрузке раскрывает своё меню: ловим его сразу, пока он не разложил по нему журнал
  const quick = setInterval(() => {
    try {
      updateSiteMenu();
    } catch {}
    if (siteMenu.tries || Date.now() - startedAt > 20000) {
      clearInterval(quick);
    }
  }, 100);
  setInterval(() => {
    try {
      updateSiteMenu();
    } catch (e) {
      siteMenu.note = String(e.stack);
    }
  }, 700);
  setInterval(() => {
    try {
      watchLearningForm();
    } catch {}
    try {
      watchSchedulePage();
    } catch {}
    try {
      learnLessonFormats();
    } catch {}
  }, 1000);
  setInterval(() => {
    if (!ui.host.isConnected) {
      document.documentElement.append(ui.host);
    }
    try {
      followMesh();
      followPage();
      ensureMyClasses();
      ensureQuarterDeals();
    } catch {}
  }, 2000);
  setInterval(() => {
    if (state.day && state.day !== viewedDay() && !state.loading && !state.busy && !pendingClicks.size) {
      state.lessons = [];
      loadDay();
    } else {
      followBell();
      autoSendHomework();
      autoPlaceDigital();
      if (!state.open) {
        render();
      }
    }
  }, 30000);
};

document.body ? boot() : addEventListener("DOMContentLoaded", boot);

})();
