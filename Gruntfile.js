module.exports = function (grunt) {

  grunt.initConfig({
    // Limpa as pastas antes de gerar arquivos novos
    clean: {
      dev: ['dev/*'],
      prod: ['dist/*']
    },

    // Compila LESS para CSS
    less: {
      development: {
        options: {
          paths: ['src/styles']
        },
        files: {
          'dev/styles/main.css': 'src/styles/main.less'
        }
      },
      production: {
        options: {
          paths: ['src/styles'],
          cleanCss: true
        },
        files: {
          'dist/styles/main.min.css': 'src/styles/main.less'
        }
      }
    },

    // Minifica ou apenas copia JS conforme ambiente
    uglify: {
      development: {
        options: {
          mangle: false,
          beautify: true
        },
        files: {
          'dev/scripts/main.js': ['src/scripts/main.js']
        }
      },
      production: {
        options: {
          mangle: true
        },
        files: {
          'dist/scripts/main.min.js': ['src/scripts/main.js']
        }
      }
    },

    // Copia HTML e outros arquivos (exceto LESS)
    copy: {
      dev: {
        files: [
          {
            expand: true,
            cwd: 'src/',
            src: ['**/*', '!**/*.less', '!img/**'],
            dest: 'dev/'
          }
        ]
      },
      prod: {
        files: [
          {
            expand: true,
            cwd: 'src/',
            src: ['**/*', '!**/*.less', '!img/**'],
            dest: 'dist/'
          }
        ]
      }
    },

    // Substitui caminhos de CSS e JS conforme o ambiente
    replace: {
      dev: {
        src: ['dev/index.html'],
        overwrite: true,
        replacements: [
          {
            from: /<link rel="stylesheet" href=".*">/,
            to: '<link rel="stylesheet" href="styles/main.css">'
          },
          {
            from: /<script src=".*"><\/script>/,
            to: '<script src="scripts/main.js"></script>'
          }
        ]
      },
      prod: {
        src: ['dist/index.html'],
        overwrite: true,
        replacements: [
          {
            from: /<link rel="stylesheet" href=".*">/,
            to: '<link rel="stylesheet" href="styles/main.min.css">'
          },
          {
            from: /<script src=".*"><\/script>/,
            to: '<script src="scripts/main.min.js"></script>'
          }
        ]
      }
    },

    // Otimiza imagens para dev e prod
    imagemin: {
      dev: {
        files: [{
          expand: true,
          cwd: 'src/img/',
          src: ['**/*.{png,jpg,jpeg,gif,svg}'],
          dest: 'dev/img/'
        }]
      },
      prod: {
        options: {
          optimizationLevel: 5,
          progressive: true,
          interlaced: true
        },
        files: [{
          expand: true,
          cwd: 'src/img/',
          src: ['**/*.{png,jpg,jpeg,gif,svg}'],
          dest: 'dist/img/'
        }]
      }
    }
  });

  // Carrega os plugins
  grunt.loadNpmTasks('grunt-contrib-clean');
  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-uglify');
  grunt.loadNpmTasks('grunt-contrib-copy');
  grunt.loadNpmTasks('grunt-text-replace');
  grunt.loadNpmTasks('grunt-contrib-imagemin');

  // Tarefas de ambiente
  grunt.registerTask('dev', [
    'clean:dev',
    'less:development',
    'uglify:development',
    'copy:dev',
    'imagemin:dev',
    'replace:dev'
  ]);

  grunt.registerTask('prod', [
    'clean:prod',
    'less:production',
    'uglify:production',
    'copy:prod',
    'imagemin:prod',
    'replace:prod'
  ]);

  // Tarefa padrão
  grunt.registerTask('default', ['dev']);
};
