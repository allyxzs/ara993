.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara993 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara993 demo

grafico:
	./bin/ara993 grafico assets/grafico.svg

serve:
	./bin/ara993 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara993 grafico /tmp/ara993-grafico-check.svg
	diff assets/grafico.svg /tmp/ara993-grafico-check.svg
	./bin/ara993 demo > /dev/null
	./bin/ara993 analisar --arquivo exemplo/cenarios.json > /dev/null

clean:
	rm -rf node_modules dist
