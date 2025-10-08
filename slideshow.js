const images = [
        '',
      ]
      window.onload = () => {
        // preloading
        document.body.style.backgroundImage = `url(${images[0]})`
        document.querySelector('.hidden').src = images[1]
        let i = 1
        setInterval(() => {
          document.body.style.backgroundImage = `url(${images[i++]})`

          if (i === images.length) i = 0
          else {
            // preload the next image, so that it transitions smoothly
            document.querySelector('.hidden').src = images[i]
          }
        }, 7000)
      }